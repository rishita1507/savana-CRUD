const productNameControl=document.getElementById('productName')
const productPriceControl=document.getElementById('productPrice')
const productCategoryControl=document.getElementById('productCategory')
const productSizeControl=document.getElementById('productSize')
const productStockControl=document.getElementById('productStock')
const productImageControl=document.getElementById('productImage')
const productDescriptionControl=document.getElementById('productDescription')
const addBtn=document.getElementById('addBtn')
const updateBtn=document.getElementById('updateBtn')
const productContainer=document.getElementById('productContainer')
const productForm=document.getElementById('productForm')

let products = [
    {
        productId: 1,
        productName: "Oversized Denim Jacket",
        productPrice: 2499,
        productCategory: "Women",
        productSize: "M",
        productStock: 15,
        productImage: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=600",
        productDescription: "Premium oversized denim jacket for everyday styling."
    },
    {
        productId: 2,
        productName: "Classic White Shirt",
        productPrice: 1299,
        productCategory: "Men",
        productSize: "L",
        productStock: 20,
        productImage: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600",
        productDescription: "Elegant white shirt with a comfortable fit."
    },
    {
        productId: 3,
        productName: "Casual Summer Dress",
        productPrice: 1899,
        productCategory: "Women",
        productSize: "S",
        productStock: 12,
        productImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600",
        productDescription: "Beautiful summer dress for casual outings."
    },
    {
        productId: 4,
        productName: "Leather Handbag",
        productPrice: 2999,
        productCategory: "Accessories",
        productSize: "M",
        productStock: 8,
        productImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600",
        productDescription: "Stylish handbag with a premium finish."
    },
    {
        productId: 5,
        productName: "Classic Sneakers",
        productPrice: 2199,
        productCategory: "Footwear",
        productSize: "L",
        productStock: 18,
        productImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        productDescription: "Comfortable sneakers for everyday wear."
    }
];

// function onRead(arr){
//     let result=''
//     arr.forEach((ele,i)=>{
//         result+=`
//         <tr id="${ele.productId}">
//         <td>${i+1}</td>
//         <td>${ele.productName}</td>
//         <td>${ele.productPrice}</td>
//         <td>${ele.productCategory}</td>
//         <td>${ele.productSize}</td>
//         <td>${ele.productStock}</td>
//         <td>${ele.productImage}</td>
//         <td>${ele.productDescription}</td>
//         <td>
//         <button class="btn btn-sm btn-outline" data-id="${ele.productId}" onclick="onEdit(this)">
//         </td>
//         <td>
//         <button class="btn btn-sm btn-outline" data-id="${ele.productId}" onclick="onRemove(this)">
//         </td>
//         </tr>
//         `
//     })

// productContainer.innerHTML=result;
// }
// onRead(products)


function onRead(arr) {
    let result = '';

    arr.forEach((ele, i) => {
        result += `
        <div class="col-md-4">
            <div class="product-card">

                <img src="${ele.productImage}" class="product-image" alt="${ele.productName}">
                <div class="product-info">
                    <h5>${ele.productName}</h5>
                    <p class="product-price">₹${ele.productPrice}</p>
                    <p class="product-category">
                        ${ele.productCategory} | Size: ${ele.productSize}
                    </p>
                    <p>Stock: ${ele.productStock}</p>
                    <p class="product-description">
                        ${ele.productDescription}
                    </p>
                    <div class="product-actions">
                        <button class="edit-btn"
                            data-id="${ele.productId}"
                            onclick="onEdit(this)">
                            Edit
                        </button>
                        <button class="delete-btn"
                            data-id="${ele.productId}"
                            onclick="onRemove(this)">
                            Remove
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `;
    });

    productContainer.innerHTML = result;
}

onRead(products);


// create
function onAdd(e){
    e.preventDefault()

    let obj={
        productName:productNameControl.value,
        productPrice:productPriceControl.value,
        productCategory:productCategoryControl.value,
        productSize:productSizeControl.value,
        productStock:productStockControl.value,
        productImage:productImageControl.value,
        productDescription:productDescriptionControl.value,
        productId:crypto.randomUUID()
    
    }
    console.log(obj)
    products.push(obj)
    productForm.reset()
    onRead(products)

}
productForm.addEventListener("submit",onAdd)

// Edit
function onEdit(ele){
    let Edit_Id=ele.getAttribute("data-id")
    console.log(Edit_Id)
    let Edit_Obj=products.find(e=>{
        return e.productId == Edit_Id
    })
    productNameControl.value=Edit_Obj.productName,
    productPriceControl.value=Edit_Obj.productPrice,
    productCategoryControl.value=Edit_Obj.productCategory,
    productSizeControl.value=Edit_Obj.productSize,
    productStockControl.value=Edit_Obj.productStock,
    productImageControl.value=Edit_Obj.productImage,
    productDescriptionControl.value=Edit_Obj.productDescription
    console.log(Edit_Obj)

    addBtn.classList.add('d-none')
    updateBtn.classList.remove('d-none')
    productForm.setAttribute('edit-id',Edit_Id)

    productForm.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
});

}

// update 
function onUpdate(){
    let update_Id=productForm.getAttribute('edit-id')
    console.log(update_Id)

    let update_obj={
        productId:update_Id,
        productName:productNameControl.value,
        productPrice:productPriceControl.value,
        productCategory:productCategoryControl.value,
        productSize:productSizeControl.value,
        productStock:productStockControl.value,
        productImage:productImageControl.value,
        productDescription:productDescriptionControl.value

    }
    console.log(update_obj)
    let getIndex=products.findIndex(e=>{
        return e.productId == update_Id
    })

     products[getIndex]=update_obj
     productForm.reset()
     saveData()
     onRead(products)
     addBtn.classList.remove('d-none')
     updateBtn.classList.add('d-none')
     productForm.setAttribute('edit-id')

     productForm.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
});


     

}
updateBtn.addEventListener('click',onUpdate)


