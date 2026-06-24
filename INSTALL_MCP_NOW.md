# 🚀 Install Supabase MCP Right Now

## Step 1: Get Your Service Role Key

1. Go to: https://supabase.com/dashboard/project/pvzgourpaesbvtjclpvk/settings/api
2. Scroll to "Project API keys"
3. Find the **service_role** key (NOT the anon key)
4. Click to reveal and copy it
5. ⚠️ **Important:** This key has full database access - keep it secret!

## Step 2: Open Cursor Settings

Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) and type:
```
Preferences: Open User Settings (JSON)
```

## Step 3: Add MCP Configuration

Add this to your settings.json:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_URL": "https://pvzgourpaesbvtjclpvk.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "PASTE_YOUR_SERVICE_ROLE_KEY_HERE"
      }
    }
  }
}
```

**Replace `PASTE_YOUR_SERVICE_ROLE_KEY_HERE` with your actual service role key!**

## Step 4: Save and Restart Cursor

1. Save the settings.json file (Ctrl+S)
2. Close Cursor completely
3. Reopen Cursor

## Step 5: Test It!

Ask me (in this chat):
```
"Show me all tables in my Supabase database"
"Query the users table"
"Count lessons in the database"
```

---

## Full Example Settings

If your settings.json already has other settings, it should look like this:

```json
{
  "editor.fontSize": 14,
  "editor.tabSize": 2,
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_URL": "https://pvzgourpaesbvtjclpvk.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "YOUR_SERVICE_ROLE_KEY_HERE"
      }
    }
  }
}
```

---

**Once installed, come back to this chat and let me know - I'll query your database and show you all the tables! 🎉**
