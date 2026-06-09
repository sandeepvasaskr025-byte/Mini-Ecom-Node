const Product = require("../models/productModels");
const errorHandler = require("../helper/handleError");
const APIHelper = require("../helper/APIHelper");
const getAllProducts = async(req,res,next)=>{
    const resultsPerPage = 4;
    const apiHelper = new APIHelper(Product.find(),req.query).search(); 
    const filteredQuery = apiHelper.query.clone();
    const productCount = await filteredQuery.countDocuments();
    const totalPages = Math.ceil(productCount/resultsPerPage);
    const page = Number(req.query.page) || 1;
    if(totalPages > 0 && page>totalPages){
        return next(new errorHandler("This page is doesn't exist",404))
    }
    apiHelper.pagination(resultsPerPage);
   
    const product = await apiHelper.query ;
    res.status(200).json({success:true,
        product,productCount,
        resultsPerPage,totalPages,
        currentPage:page})
}
const getSingleProduct = async(req,res,next)=>{
    const id = req.params.id;
    const product = await Product.findById(id);
    if(!product){
        return next(new errorHandler("Product not found",404));
    }
   res.status(200).json({message:"Single peoduct viewed",data:product})
}
const addProducts = async(req,res)=>{
    const product = await Product.create(req.body);
    
    res.json({message:"product added sucessfully",data:product})
    // console.log(req.body);
}
const updateProduct = async(req,res,next)=>{
    let id = req.params.id;
    const product = await Product.findByIdAndUpdate(id,req.body,{
        new:true,
        runValidators:true,
    
    })
    if(!product){
        return next(new errorHandler("Product not found",404))
    }
     res.status(200).json({success:true,product});

}
const deleteProduct = async(req,res)=>{
    const id = req.params.id;
    const product = await Product.findByIdAndDelete(id);
     if(!product){
        return next(new errorHandler("Product not found",404));
    }
    res.status(200).json({success:true,message:"Product deleted success"});
   
}
module.exports = {getAllProducts,getSingleProduct,addProducts,updateProduct,deleteProduct}