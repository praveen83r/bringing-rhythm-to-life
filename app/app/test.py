from google.cloud import secretmanager

# Create the client
client = secretmanager.SecretManagerServiceClient()

# Your secret full path
secret_name = "projects/486037631413/secrets/Gmail_SK/versions/latest"

# Access the secret
response = client.access_secret_version(request={"name": secret_name})

# Decode the secret value
gmail_secret = response.payload.data.decode("UTF-8")

print("Fetched Gmail Secret:", gmail_secret)