export const formatPrice = (value:number):String=>{
    if (value >= 10000000){
        const cr = (value / 10000000).toFixed(1).replace(/\.0$/,"");
        return `₹${cr}Cr`;
    }
    if (value >= 100000){
        const L = (value / 100000).toFixed(1).replace(/\.0$/,"");
        return `₹${L}L`;
    }
    return `₹${value.toLocaleString()}`;
}