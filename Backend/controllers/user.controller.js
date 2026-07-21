import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";


export const getCurrentUser = async(req ,res)=>{
    try {
        const userId = req.userId
        const user = await User.findById(userId).select("-password")
        if(!user){
            return res.status(400).json({message:"User not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
        return res.status(400).json({message:"get current User error"})
    }
}

export const updateAssistant = async (req, res) => {
    try {

        const { assistantName, imageUrl } = req.body

        let assistantImage;

        if (req.file) {

            const uploadedImage = await uploadOnCloudinary(req.file.path)

            assistantImage = uploadedImage.secure_url

        } else {

            assistantImage = imageUrl
        }

        const user = await User.findByIdAndUpdate(
            req.userId,
            {
                assistantName,
                assistantImage
            },
            { new: true }
        ).select("-password")

        return res.status(200).json(user)

    } catch (error) {

        console.log(error)

        return res.status(400).json({
            message: "updateAssistant user error"
        })
    }
}