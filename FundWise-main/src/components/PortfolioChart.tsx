/**
 * PortfolioChart — interactive SVG line chart with scrub gesture.
 *
 * Drag horizontally to reveal the value + date at each day. Built with
 * react-native-svg + Gesture from react-native-gesture-handler so it stays
 * smooth and doesn't fight the parent ScrollView (uses activeOffsetX so
 * vertical scroll still works).
 */
import React, { useMemo, useState, useCallback } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent } from 'react-native';
import Svg, { Path, Circle, Line, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import type { PortfolioHistoryPoint } from '../hooks/usePortfolioHistory';

interface Props {
    data: PortfolioHistoryPoint[];
    height?: number;
    isProfit?: boolean;
    investedAmount?: number;
}

const C = {
    green: '#10B981',
    red: '#EF4444',
    text: '#111315',
    textMut: '#9CA3AF',
    border: '#E5E7EB',
    cardBg: '#FFFFFF',
};

const PAD_H = 16;
const PAD_TOP = 28;
const PAD_BOTTOM = 36;

const fmtINR = (n: number): string => {
    if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`;
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(2)} K`;
    return `₹${n.toFixed(0)}`;
};

const fmtDate = (ts: number): string => {
    const d = new Date(ts);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

/**
 * Monotone-cubic smoothing — gives nice curves without overshoot.
 * Based on the d3-shape monotoneX algorithm, simplified.
 */
function smoothPath(points: { x: number; y: number }[]): string {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

    const n = points.length;
    const tangents: number[] = new Array(n).fill(0);
    const dx: number[] = new Array(n - 1);
    const slopes: number[] = new Array(n - 1);

    for (let i = 0; i < n - 1; i++) {
        dx[i] = points[i + 1].x - points[i].x;
        slopes[i] = (points[i + 1].y - points[i].y) / (dx[i] || 1);
    }

    tangents[0] = slopes[0];
    tangents[n - 1] = slopes[n - 2];
    for (let i = 1; i < n - 1; i++) {
        if (slopes[i - 1] * slopes[i] <= 0) {
            tangents[i] = 0;
        } else {
            tangents[i] = (slopes[i - 1] + slopes[i]) / 2;
            // Clamp to avoid overshoot (Fritsch-Carlson)
            const a = tangents[i] / slopes[i - 1];
            const b = tangents[i] / slopes[i];
            const s = Math.max(a, b);
            if (s > 3) tangents[i] = 3 * Math.min(slopes[i - 1], slopes[i]);
        }
    }

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < n - 1; i++) {
        const x1 = points[i].x + dx[i] / 3;
        const y1 = points[i].y + (tangents[i] * dx[i]) / 3;
        const x2 = points[i + 1].x - dx[i] / 3;
        const y2 = points[i + 1].y - (tangents[i + 1] * dx[i]) / 3;
        d += ` C ${x1} ${y1}, ${x2} ${y2}, ${points[i + 1].x} ${points[i + 1].y}`;
    }
    return d;
}

export default function PortfolioChart({
    data,
    height = 200,
    isProfit = true,
    investedAmount,
}: Props) {
    const [width, setWidth] = useState(0);
    const [activeIdx, setActiveIdx] = useState<number | null>(null);

    const onLayout = useCallback((e: LayoutChangeEvent) => {
        setWidth(e.nativeEvent.layout.width);
    }, []);

    const lineColor = isProfit ? C.green : C.red;
    const gradId = `pf-grad-${isProfit ? 'g' : 'r'}`;

    const { points, path, areaPath, minVal, maxVal, baselineY } = useMemo(() => {
        if (data.length === 0 || width === 0) {
            return { points: [], path: '', areaPath: '', minVal: 0, maxVal: 0, baselineY: 0 };
        }

        const values = data.map(d => d.value);
        const min = Math.min(...values);
        const max = Math.max(...values);
        const range = max - min || 1;

        const chartW = width - PAD_H * 2;
        const chartH = height - PAD_TOP - PAD_BOTTOM;

        const pts = data.map((d, i) => {
            const x = data.length === 1
                ? chartW / 2 + PAD_H
                : PAD_H + (i / (data.length - 1)) * chartW;
            const y = PAD_TOP + chartH - ((d.value - min) / range) * chartH;
            return { x, y, raw: d };
        });

        const linePath = smoothPath(pts.map(p => ({ x: p.x, y: p.y })));
        // Area fill: line down to bottom
        const last = pts[pts.length - 1];
        const first = pts[0];
        const area = `${linePath} L ${last.x} ${height - PAD_BOTTOM} L ${first.x} ${height - PAD_BOTTOM} Z`;

        // Invested baseline (dashed horizontal line)
        let blY = -1;
        if (investedAmount !== undefined && investedAmount > 0
            && investedAmount >= min && investedAmount <= max) {
            blY = PAD_TOP + chartH - ((investedAmount - min) / range) * chartH;
        }

        return {
            points: pts,
            path: linePath,
            areaPath: area,
            minVal: min,
            maxVal: max,
            baselineY: blY,
        };
    }, [data, width, height, investedAmount]);

    const updateActive = useCallback((x: number) => {
        if (points.length === 0) return;
        const clampedX = Math.max(points[0].x, Math.min(points[points.length - 1].x, x));
        // Binary-search nearest point
        let lo = 0;
        let hi = points.length - 1;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (points[mid].x < clampedX) lo = mid + 1; else hi = mid;
        }
        // Pick closer of lo-1 / lo
        let idx = lo;
        if (lo > 0 && Math.abs(points[lo - 1].x - clampedX) < Math.abs(points[lo].x - clampedX)) {
            idx = lo - 1;
        }
        setActiveIdx(idx);
    }, [points]);

    const clearActive = useCallback(() => setActiveIdx(null), []);

    const pan = useMemo(
        () =>
            Gesture.Pan()
                .activeOffsetX([-6, 6])  // play nice with vertical ScrollView
                .onBegin((e) => { runOnJS(updateActive)(e.x); })
                .onUpdate((e) => { runOnJS(updateActive)(e.x); })
                .onEnd(() => { runOnJS(clearActive)(); })
                .onFinalize(() => { runOnJS(clearActive)(); }),
        [updateActive, clearActive],
    );

    const active = activeIdx !== null ? points[activeIdx] : null;
    const displayPoint = active ?? points[points.length - 1];
    const displayValue = displayPoint?.raw.value;
    const displayDate = displayPoint?.raw.timestamp;

    // Tooltip position (clamp inside chart)
    const tooltipW = 140;
    const rawTLeft = (active?.x ?? 0) - tooltipW / 2;
    const tooltipLeft = Math.max(PAD_H, Math.min(width - PAD_H - tooltipW, rawTLeft));

    // Loading / empty state
    if (data.length === 0) {
        return (
            <View style={[styles.wrap, { height }]} onLayout={onLayout}>
                <View style={styles.empty}>
                    <Text style={styles.emptyText}>No chart data yet</Text>
                </View>
            </View>
        );
    }

    return (
        <View onLayout={onLayout}>
            {/* Floating header — value + date */}
            <View style={styles.headerRow}>
                <View>
                    <Text style={styles.headerLabel}>
                        {active ? 'On this day' : 'Latest value'}
                    </Text>
                    <Text style={styles.headerValue}>
                        {displayValue !== undefined ? fmtINR(displayValue) : '—'}
                    </Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                    <Text style={styles.headerLabel}>
                        {active ? 'Date' : 'as of'}
                    </Text>
                    <Text style={styles.headerDate}>
                        {displayDate !== undefined ? fmtDate(displayDate) : '—'}
                    </Text>
                </View>
            </View>

            <GestureDetector gesture={pan}>
                <View style={{ width: '100%', height }}>
                    {width > 0 && (
                        <Svg width={width} height={height}>
                            <Defs>
                                <SvgGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                                    <Stop offset="0" stopColor={lineColor} stopOpacity="0.28" />
                                    <Stop offset="1" stopColor={lineColor} stopOpacity="0.02" />
                                </SvgGradient>
                            </Defs>

                            {/* Subtle horizontal grid (top + bottom) */}
                            <Line
                                x1={PAD_H} y1={PAD_TOP}
                                x2={width - PAD_H} y2={PAD_TOP}
                                stroke={C.border} strokeWidth={1} strokeDasharray="3,4"
                            />
                            <Line
                                x1={PAD_H} y1={height - PAD_BOTTOM}
                                x2={width - PAD_H} y2={height - PAD_BOTTOM}
                                stroke={C.border} strokeWidth={1} strokeDasharray="3,4"
                            />

                            {/* Invested baseline */}
                            {baselineY > 0 && (
                                <Line
                                    x1={PAD_H} y1={baselineY}
                                    x2={width - PAD_H} y2={baselineY}
                                    stroke={C.textMut} strokeWidth={1} strokeDasharray="2,5"
                                    opacity={0.5}
                                />
                            )}

                            {/* Area fill */}
                            <Path d={areaPath} fill={`url(#${gradId})`} />

                            {/* Line */}
                            <Path d={path} stroke={lineColor} strokeWidth={2.5} fill="none"
                                strokeLinecap="round" strokeLinejoin="round" />

                            {/* Scrub line + dot */}
                            {active && (
                                <>
                                    <Line
                                        x1={active.x} y1={PAD_TOP - 4}
                                        x2={active.x} y2={height - PAD_BOTTOM + 4}
                                        stroke={C.text} strokeWidth={1} opacity={0.35}
                                    />
                                    <Circle cx={active.x} cy={active.y} r={7}
                                        fill="#FFFFFF" stroke={lineColor} strokeWidth={2.5} />
                                </>
                            )}
                        </Svg>
                    )}

                    {/* y-axis min/max labels */}
                    {width > 0 && (
                        <>
                            <Text style={[styles.axisLabel, { top: PAD_TOP - 18, left: PAD_H }]}>
                                {fmtINR(maxVal)}
                            </Text>
                            <Text style={[styles.axisLabel, { bottom: PAD_BOTTOM - 18, left: PAD_H }]}>
                                {fmtINR(minVal)}
                            </Text>
                        </>
                    )}

                    {/* Date axis (start / mid / end) */}
                    {data.length >= 2 && (
                        <View style={styles.dateAxis}>
                            <Text style={styles.dateLabel}>{fmtDate(data[0].timestamp)}</Text>
                            {data.length >= 5 && (
                                <Text style={styles.dateLabel}>
                                    {fmtDate(data[Math.floor(data.length / 2)].timestamp)}
                                </Text>
                            )}
                            <Text style={styles.dateLabel}>{fmtDate(data[data.length - 1].timestamp)}</Text>
                        </View>
                    )}

                    {/* Scrub tooltip pill */}
                    {active && (
                        <View
                            pointerEvents="none"
                            style={[
                                styles.tooltip,
                                { left: tooltipLeft, top: Math.max(0, active.y - 56), width: tooltipW },
                            ]}
                        >
                            <Text style={styles.tooltipValue}>{fmtINR(active.raw.value)}</Text>
                            <Text style={styles.tooltipDate}>{fmtDate(active.raw.timestamp)}</Text>
                        </View>
                    )}
                </View>
            </GestureDetector>
        </View>
    );
}

const styles = StyleSheet.create({
    wrap: { width: '100%', alignItems: 'center', justifyContent: 'center' },
    empty: { alignItems: 'center', justifyContent: 'center' },
    emptyText: { color: C.textMut, fontSize: 13 },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 4,
        marginBottom: 8,
    },
    headerLabel: { fontSize: 11, color: C.textMut, fontWeight: '500' },
    headerValue: { fontSize: 22, fontWeight: '800', color: C.text, marginTop: 2 },
    headerDate: { fontSize: 13, fontWeight: '600', color: C.text, marginTop: 2 },
    axisLabel: {
        position: 'absolute',
        fontSize: 10,
        color: C.textMut,
        fontWeight: '500',
    },
    dateAxis: {
        position: 'absolute',
        bottom: 4,
        left: PAD_H,
        right: PAD_H,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dateLabel: { fontSize: 10, color: C.textMut, fontWeight: '500' },
    tooltip: {
        position: 'absolute',
        backgroundColor: '#111315',
        borderRadius: 10,
        paddingVertical: 6,
        paddingHorizontal: 10,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
    },
    tooltipValue: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
    tooltipDate: { color: 'rgba(255,255,255,0.7)', fontSize: 10, fontWeight: '500', marginTop: 1 },
});
