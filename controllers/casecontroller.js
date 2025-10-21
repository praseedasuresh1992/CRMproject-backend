const cases=require('../model/casemodel')

exports.createCase = async (req, res) => {
  const {title,description,status,assignedTo,customerId}=req.body
  try {
    const newCase = new cases({title,description,status,assignedTo,customerId});
    await newCase.save();
     return res.status(201).json({ message: "Case created successfully", case: newCase });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};


exports.getCases = async (req, res) => {
  try {
    const allcases = await cases.find().populate('customerId assignedTo');
    res.status(200).json(allcases);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Case
exports.updateCase = async (req, res) => {
  try {
    const {id}=req.params
    const {title,description,status,assignedTo}=req.body
    const updated = await cases.findByIdAndUpdate(id,{title,description,status,assignedTo},{ new: true, runValidators: true })
    if(!updated)
            return res.status(404).json({message:"case not found"})
    return res.status(200).json(updated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.deleteCase=async(req,res)=>{
    try{
    const {id}=req.params
    console.log(id)
        const deletedcase=await cases.findByIdAndDelete(id)
    
    if(!deletedcase)
            return res.status(404).json({message:"not found"})
    return res.status(200).json({message:"success",data:deletedcase})

}
    catch(err){
        return res.status(500).json({message:`server error ${err.message}`})
    }
}