const product = require('../models/product')

const getAllProducts = async(req, res) => {
    const {company, name, sort, select} = req.query;
    const QueryObject = {};

    if(company){
        QueryObject.company = company;
    }

    if(name){
        QueryObject.name = {$regex: name, $options: 'i'};
    }

    let apiData = product.find(QueryObject);
    if(sort){
        sortFix = sort.replace(",", " ")
        apiData = apiData.sort(sortFix)
    }
    if(select){
        // selectFix = select.replace(",", " ")
        selectFix = select.split(",").join (" ")
        apiData = apiData.select(selectFix)
    }

    // pagination

    let page = Number(req.query.page) || 1;
    let limit = Number(req.query.limit) || 3;

    let skip = (page - 1) * limit;

    apiData = apiData.skip(skip).limit(limit)

    const myData = await apiData
    res.status(200).json({myData, nbHits: myData.length})
}
const getAllProductsTesting = async(req, res) => {
    const myData = await product.find(req.query).sort('-name')
    
    res.status(200).json({myData})
}

module.exports = {getAllProducts, getAllProductsTesting};