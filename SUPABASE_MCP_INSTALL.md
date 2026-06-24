# Installing Supabase MCP in Cursor

MCP (Model Context Protocol) allows Cursor AI to directly interact with your Supabase backend, making it easy to query, insert, and manage data without leaving the editor.

## What You Can Do With Supabase MCP

Once installed, you can ask Cursor AI to:
- Query your database tables
- Insert or update data
- Check table schemas
- Run SQL queries
- Verify authentication
- Manage your backend

## Installation Steps

### Step 1: Get Your Service Role Key

1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Select your project
3. Go to **Settings** → **API**
4. Under "Project API keys", find the **service_role** key
5. Click to reveal and copy it
   - ⚠️ **IMPORTANT:** This key has full access to your database. Keep it secret!
   - Never commit it to git
   - Never share it publicly

### Step 2: Open Cursor Settings

**Option A: Via Command Palette**
1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type "Preferences: Open User Settings (JSON)"
3. Press Enter

**Option B: Via Menu**
1. Go to File → Preferences → Settings
2. Click the "Open Settings (JSON)" icon in the top right

**Option C: Direct File Edit**
1. Open your Cursor settings file directly:
   - Windows: `%APPDATA%\Cursor\User\settings.json`
   - Mac: `~/Library/Application Support/Cursor/User/settings.json`
   - Linux: `~/.config/Cursor/User/settings.json`

### Step 3: Add MCP Configuration

In the settings.json file, add this configuration:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_URL": "https://your-project-id.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key-here"
      }
    }
  }
}
```

**Important:**
- Replace `https://your-project-id.supabase.co` with your actual Supabase project URL
- Replace `your-service-role-key-here` with your actual service role key
- If you already have other settings in the file, just add the `mcpServers` section

**Full Example with Other Settings:**
```json
{
  "editor.fontSize": 14,
  "editor.tabSize": 2,
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_URL": "https://abcdefghijk.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  }
}
```

### Step 4: Save and Restart Cursor

1. Save the settings.json file
2. Close Cursor completely
3. Reopen Cursor
4. The Supabase MCP server will start automatically

### Step 5: Verify Installation

1. Open Cursor
2. Start a new chat with the AI
3. Ask: "Can you query my Supabase database?"
4. The AI should now be able to access your Supabase backend

## Example Usage

Once installed, you can ask the AI things like:

### Query Data
```
"Show me all users in the database"
"Get the 5 most recent news articles"
"List all lessons in the 'basics' category"
```

### Insert Data
```
"Add a new lesson about bonds to the database"
"Create a test user with email test@example.com"
"Insert a news article about the stock market"
```

### Update Data
```
"Update the user with ID xxx to have 500 XP"
"Change the lesson title to 'Introduction to Stocks'"
```

### Schema Information
```
"Show me the schema for the lessons table"
"What columns does the user_portfolio table have?"
"List all tables in the database"
```

### Run SQL
```
"Run this SQL: SELECT * FROM lessons WHERE difficulty = 'beginner'"
"Count how many users have completed at least one lesson"
```

## Troubleshooting

### Issue: MCP server not starting
**Solution:**
- Check that your SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are correct
- Make sure you're using the service_role key, not the anon key
- Restart Cursor completely

### Issue: "Permission denied" errors
**Solution:**
- Verify you're using the service_role key (has full access)
- Check that your Supabase project is active (not paused)

### Issue: Can't find settings.json
**Solution:**
- Use Command Palette: `Ctrl+Shift+P` → "Preferences: Open User Settings (JSON)"
- Or create the file manually at the location for your OS

### Issue: JSON syntax error
**Solution:**
- Validate your JSON at https://jsonlint.com
- Make sure all brackets and quotes are properly closed
- Don't forget commas between settings

## Security Best Practices

1. **Never commit service role key to git**
   - It's in your Cursor settings, not in your project
   - But still, be careful not to share your settings file

2. **Use different projects for dev/prod**
   - Development Supabase project for testing
   - Production Supabase project for real users
   - Different service role keys for each

3. **Regularly rotate keys**
   - Generate new keys periodically in Supabase dashboard
   - Update your Cursor settings with new keys

4. **Limit exposure**
   - Only install MCP on your development machine
   - Don't share your Cursor settings with others

## Alternative: Project-Specific MCP

If you want MCP only for this project (not globally), you can create a `.cursorrules` file:

Create `c:\Users\HP\Desktop\Projects\Fundlingo3\.cursorrules`:

```json
{
  "mcpServers": {
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase"],
      "env": {
        "SUPABASE_URL": "https://your-project.supabase.co",
        "SUPABASE_SERVICE_ROLE_KEY": "your-service-role-key"
      }
    }
  }
}
```

⚠️ **Important:** Add `.cursorrules` to your `.gitignore` if you do this!

## Additional Resources

- [Supabase MCP GitHub](https://github.com/supabase/mcp-server-supabase)
- [Model Context Protocol Docs](https://modelcontextprotocol.io)
- [Cursor MCP Documentation](https://docs.cursor.com/context/model-context-protocol)

---

**Happy coding with Supabase MCP! 🚀**
