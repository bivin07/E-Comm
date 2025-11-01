const User = require("../Model/user")





const addWishlist = async (req, res) => {
  try {
    
   

  const { userId, productId } = req.body;

   console.log(" Wishlist request body:", req.body);

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
      await user.save();
    }


    const foundUser = await User.findById(userId);
    if (!foundUser) {
      return res.status(400).json({ message: "user not found" });
    }

  
    const populatedUser = await User.findById(userId).populate("wishlist");
    return res.status(200).json({
      message: "Wishlist updated successfully",
      wishlist: populatedUser.wishlist
    });
  } catch (err) {
    res.status(500).json({ message: "Error adding wishlist", error: err.message });
  }
};





 const  getWishlist = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).populate("wishlist");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json(user.wishlist);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};


const removeWishlist = async (req, res) => {
  try {
    const { userId, productId } = req.body;
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.wishlist = user.wishlist.filter(
      (item) => item.toString() !== productId
    );
    await user.save();

    const populatedUser = await User.findById(userId).populate("wishlist");
    res.status(200).json({
      message: "Product removed from wishlist",
      wishlist: populatedUser.wishlist
    });
  } catch (err) {
    res.status(500).json({ message: "Error removing wishlist", error: err.message });
  }
};2



module.exports={addWishlist,getWishlist,removeWishlist}



// const removewishlist = async(req,res)=>{
// const {userid,productId}= req.body
// try{
// }catch(err){
// }
// }