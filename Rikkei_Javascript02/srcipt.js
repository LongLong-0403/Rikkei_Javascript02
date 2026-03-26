let toastBox = document.getElementById("toastBox"); 
let successMsg = "Thành Công!"; 
let errorMsg = "Có lỗi xảy ra! "; 
let infoMsg = "Thông tin!"; 
let warningMsg = "Cảnh báo!"; 

function showToast(msg){ // tạo hàm hiển thị thông báo nội dung 
    let toast = document.createElement('div');  // tạo thẻ div mới để chứa nội dung hiển thị 
    toast.classList.add('toast'); // thêm class toast để css nội dung hiển thị 
    toast.innerHTML =msg; // gán nội dung thông báo vào thẻ div 
    toastBox.appendChild(toast);  // Thêm thẻ toast vào trong phần tử toastBox (vùng chứa các thông báo)

    if(msg.includes('Có lỗi')){
        toast.classList.add('error'); 
    }
    if(msg.includes("Thông tin")){
        toast.classList.add("info"); 
    }
    if(msg.includes("Cảnh báo")){
        toast.classList.add("warning"); 
    }

    setTimeout(()=>{ // set khoảng thời gian để biến mất thông báo 
        toast.remove(); // Xóa thông báo khỏi giao diện
    },4000); // thời gian hiển thị là 4s 
}
