import re
import os

files_to_clean = {
    r'c:\FundWise\FundWise-main\src\screens\NewsDetailScreen.tsx': [
        r'^\s*<Text style=\{styles\.sectionIcon\}>.*?</Text>\s*\n'
    ],
    r'c:\FundWise\FundWise-main\src\screens\NewsListScreen.tsx': [
        r'^\s*<Text style=\{styles\.newsEmoji\}>.*?</Text>\s*\n'
    ],
    r'c:\FundWise\FundWise-main\src\screens\NewsSummaryScreen.tsx': [
        r'^\s*<Text style=\{styles\.cardEmoji\}>.*?</Text>\s*\n'
    ]
}

for filepath, patterns in files_to_clean.items():
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            
        original_content = content
        for pattern in patterns:
            content = re.sub(pattern, '', content, flags=re.MULTILINE)
            
        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"Cleaned {filepath}")
        else:
            print(f"No changes for {filepath}")
    else:
        print(f"File not found: {filepath}")
