import { v2 as cloudinary } from "cloudinary"
import fs from "fs/promises"


cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const removeLocalFile = async (localFilePath) => {
    if (!localFilePath) return

    try {
        await fs.unlink(localFilePath)
    } catch (error) {
        if (error?.code !== "ENOENT") {
            console.error("Failed to remove local file:", error?.message)
        }
    }
}

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null
        //upload the file on cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto"
        })
        // file has been uploaded successfull
        //console.log("file is uploaded on cloudinary ", response.url);
        await removeLocalFile(localFilePath)
        return response;

    } catch (error) {
        await removeLocalFile(localFilePath) // remove the locally saved temporary file as the upload operation got failed
        console.error("Cloudinary upload failed:", error?.message)
        return null;
    }
}



export {uploadOnCloudinary}
