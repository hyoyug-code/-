import os
import base64
import json
import urllib.request
import urllib.error

# GitHub repository details
OWNER = "hyoyug-code"
REPO = "-"

# Files to upload
FILES = [
    "index.html",
    "style.css",
    "main.js",
    "assets/samgyeopsal.png",
    "assets/dakgalbi.png",
    "assets/gamjatang.png"
]

def upload_file(path, token):
    url = f"https://api.github.com/repos/{OWNER}/{REPO}/contents/{path}"
    
    # Read file and base64 encode
    try:
        with open(path, "rb") as f:
            content = base64.b64encode(f.read()).decode("utf-8")
    except Exception as e:
        print(f"Error reading {path}: {e}")
        return False

    data = {
        "message": f"Upload {path} via Table Mate Uploader",
        "content": content
    }
    
    req = urllib.request.Request(
        url,
        data=json.dumps(data).encode("utf-8"),
        headers={
            "Authorization": f"token {token}",
            "Content-Type": "application/json",
            "User-Agent": "TableMate-Uploader"
        },
        method="PUT"
    )
    
    try:
        with urllib.request.urlopen(req) as res:
            if res.status in (200, 201):
                print(f"Successfully uploaded: {path}")
                return True
    except urllib.error.HTTPError as e:
        try:
            err_msg = e.read().decode("utf-8")
            # If file already exists, we might need a SHA, but since it is a new repo, this should be fine.
            # Just in case, let's print detailed error
            err_json = json.loads(err_msg)
            print(f"Failed to upload {path}: {e.code} - {err_json.get('message', '')}")
        except:
            print(f"Failed to upload {path}: {e.code}")
    except Exception as e:
        print(f"Error uploading {path}: {e}")
    return False

def main():
    print("==================================================")
    print("   Table Mate GitHub Direct Uploader (No-Git)    ")
    print("==================================================")
    print(f"Target Repository: {OWNER}/{REPO}")
    print("\nTo upload, you need a GitHub Personal Access Token (PAT).")
    print("Generate one here: https://github.com/settings/tokens (Select 'repo' scope)")
    token = input("\nEnter your GitHub PAT: ").strip()
    
    if not token:
        print("Token is required!")
        return

    success_count = 0
    for path in FILES:
        if os.path.exists(path):
            print(f"Uploading {path}...")
            if upload_file(path, token):
                success_count += 1
        else:
            print(f"Skipping {path} (file not found)")
            
    print(f"\nUpload finished. {success_count}/{len(FILES)} files uploaded successfully.")
    if success_count == len(FILES):
        print("\n🎉 Go check your repository: https://github.com/hyoyug-code/-")

if __name__ == "__main__":
    main()
