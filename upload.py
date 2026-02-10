import oss2
import os

# --- 1. 配置阿里云 OSS ---
access_key_id = os.getenv('OSS_ACCESS_KEY_ID', 'YOUR_ACCESS_KEY_ID')
access_key_secret = os.getenv('OSS_ACCESS_KEY_SECRET', 'YOUR_ACCESS_KEY_SECRET')
endpoint = os.getenv('OSS_ENDPOINT', 'oss-cn-hangzhou.aliyuncs.com')
bucket_name = os.getenv('OSS_BUCKET', 'icreator-emoji')

if access_key_id.startswith('LTAI') or access_key_secret.startswith('dZ'):
    raise RuntimeError('OSS keys should not be hardcoded. Use environment variables.')

auth = oss2.Auth(access_key_id, access_key_secret)
bucket = oss2.Bucket(auth, endpoint, bucket_name)

# --- 2. 遍历文件夹上传 ---
base_dir = './emoji_images'
categories = ['doraemon', 'dog']

for category in categories:
    folder_path = os.path.join(base_dir, category)

    # 获取该文件夹下所有图片
    for filename in os.listdir(folder_path):
        if filename.endswith(('.jpg', '.png', '.gif')):
            file_path = os.path.join(folder_path, filename)

            # 保存路径格式：emoji/{分类}/{文件名}
            oss_key = f"emoji/{category}/{filename}"

            with open(file_path, 'rb') as f:
                bucket.put_object(oss_key, f)

            # 生成访问 URL（生产建议使用 CDN 域名）
            image_url = f"https://{bucket_name}.{endpoint}/{oss_key}"

            print(f"已上传 {filename} -> {image_url}")
