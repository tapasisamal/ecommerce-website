const products = {
    1: {
        title: "Cozy Winter Sweater",
        price: 1299,
        category: "Winter Wear / Sweaters",
        description: "Soft and warm sweater designed for comfort during cold weather.",
        images: [
            "image/s.products/sp4.avif",
            "image/s.products/sp3.avif",
            "image/s.products/sp2.avif",
            "image/s.products/sp1.avif"
        ]
    },
    2: {
        title: "Classic Winter Coat",
        price: 2499,
        category: "Winter Wear / Coats",
        description: "Warm and comfortable coat designed for everyday winter wear. Made with durable fabric to keep you cozy while maintaining a clean and stylish look.",
        images: [
            "image/products/p2.jpg",
            "image/s.products/sp5.avif",
            "image/s.products/sp54.avif",
            "image/s.products/sp55.avif"
        ]
    },
    3: {
        title: "Elegant Ladies Wrist Watch",
        price: 1799,
        category: "Accessories / Watches",
        description: "Stylish and lightweight wrist watch designed for everyday use. Features a sleek dial and comfortable strap, perfect for casual and formal outfits.",
        images: [
            "image/products/p21.avif",
            "image/s.products/sp9.avif",
            "image/s.products/sp10.avif",
            "image/s.products/sp11.avif"
        ]
    },
    4: {
        title: "Classic Men’s Wrist Watch",
        price: 2199,
        category: "Accessories / Watches",
        description: "Durable and stylish wrist watch designed for everyday wear. Features a bold dial and comfortable strap, suitable for both casual and formal looks.",
        images: [
            "image/products/p22.avif",
            "image/s.products/sp12.avif",
            "image/s.products/sp13.avif",
            "image/s.products/sp14.avif"
        ]
    },
    5: {
        title: "Professional Makeup Brush Set",
        price: 999,
        category: "Beauty / Accessories",
        description: "Soft and dense makeup brushes designed for smooth and even application of foundation, blush, eyeshadow, and powder. Gentle on skin and suitable for both beginners and professionals.",
        images: [
            "image/products/p23.avif",
            "image/s.products/sp15.avif",
            "image/s.products/sp16.avif",
            "image/s.products/sp17.avif"
        ]
    },
    6: {
        title: "Classic Everyday Shirt",
        price: 599,
        category: "Casual Wear / Shirts",
        description: "Lightweight and comfortable shirt made from soft synthetic blend. Ideal for daily wear and casual occasions.",
        images: [
            "image/products/p36.avif",
            "image/s.products/sp18.avif",
            "image/s.products/sp19.avif",
            "image/s.products/sp21.avif"
        ]
    },
    7: {
        title: "Sports Running Shoes",
        price: 1599,
        category: "Footwear / Sneakers",
        description: "Lightweight and comfortable sneakers designed for daily wear and sports. Durable sole and breathable material for all-day comfort.",
        images: [
            "image/s.products/sp25.avif",
            "image/s.products/sp22.avif",
            "image/s.products/sp23.avif",
            "image/s.products/sp24.avif"
        ]
    },
    8: {
        title: "Stylish UV Protection Sunglasses",
        price: 1299,
        category: "Accessories / Sunglasses",
        description: "Trendy sunglasses designed to protect your eyes from harmful UV rays while keeping you stylish. Lightweight and comfortable for all-day wear.",
        images: [
            "image/products/p26.avif",
            "image/s.products/sp26.avif",
            "image/s.products/sp27.avif",
            "image/s.products/sp28.avif"
        ]
    },
    9: {
        title: "Classic Leather Jacket",
        price: 4499,
        category: "Winter Wear / Jackets",
        description: "Durable and stylish leather jacket designed for everyday wear. Offers a sleek look while keeping you warm and comfortable.",
        images: [
            "image/products/p27.avif",
            "image/s.products/sp29.avif",
            "image/s.products/sp30.avif",
            "image/s.products/sp31.avif"
        ]
    },
    10: {
        title: "Elegant Ladies Handbag",
        price: 1599,
        category: "Accessories / Bags",
        description: "Stylish and spacious handbag designed to carry your essentials with ease. Perfect for daily use or special outings.",
        images: [
            "image/products/p28.avif",
            "image/s.products/sp32.avif",
            "image/s.products/sp33.avif",
            "image/s.products/sp34.avif"
        ]
    },
    11: {
        title: "Elegant Fashion Necklace",
        price: 899,
        category: "Accessories / Jewelry",
        description: "Stylish and lightweight necklace designed to complement any outfit. Perfect for casual and formal occasions.",
        images: [
            "image/products/p29.avif",
            "image/s.products/sp35.avif",
            "image/s.products/sp36.avif",
            "image/s.products/sp37.avif"
        ]
    },
    12: {
        title: "Trendy Colorful Sunglasses",
        price: 999,
        category: "Accessories / Sunglasses",
        description: "Vibrant and stylish sunglasses designed to protect your eyes from UV rays while adding a pop of color to your outfit. Lightweight and comfortable for all-day wear.",
        images: [
            "image/products/p30.avif",
            "image/s.products/sp38.avif",
            "image/s.products/sp39.avif",
            "image/s.products/sp40.avif"
        ]
    },
    13: {
        title: "Mobile Phone Cover",
        price: 499,
        category: "Accessories / Mobile Covers",
        description: "Durable and lightweight phone cover designed to protect your device from scratches and drops. Available in multiple colors and patterns.",
        images: [
            "image/products/p31.avif",
            "image/s.products/sp42.avif",
            "image/s.products/sp43.avif",
            "image/s.products/sp44.avif"
        ]
    },
    14: {
        title: "High-Performance Laptop",
        price: 45999,
        category: "Electronics / Laptops",
        description: "Powerful and lightweight laptop designed for work, study, and entertainment. Features fast processing, ample storage, and a sleek design for everyday use.",
        images: [
            "image/products/p35.avif",
            "image/s.products/sp45.avif",
            "image/s.products/sp46.avif",
            "image/s.products/sp47.avif"
        ]
    },
    15: {
        title: "Cozy Beanie Hat",
        price: 699,
        category: "Winter Wear / Hats",
        description: "Warm and soft beanie hat designed for cold weather. Comfortable fit and perfect for casual winter outfits",
        images: [
            "image/products/p33.avif",
            "image/s.products/sp48.avif",
            "image/s.products/sp49.avif",
            "image/s.products/sp50.avif"
        ]
    },
    16: {
        title: "Comfortable Cotton Socks",
        price: 299,
        category: "Winter Wear / Socks",
        description: "Soft and breathable socks designed for everyday wear. Provides comfort and a snug fit for all-day use.",
        images: [
            "image/products/p34.avif",
            "image/s.products/sp51.avif",
            "image/s.products/sp52.avif",
            "image/s.products/sp53.avif"
        ]
    }
};

// ---------------- PRODUCT LOAD ----------------

const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");/*This code reads the product ID from the URL so sproduct.html knows which product to show*/

if(products[productId]) {
    document.getElementById("title").textContent = products[productId].title;
    
    // number for logic
    const productPrice = Number(products[productId].price);

   // display with ₹
    document.getElementById("price").textContent = `₹${productPrice}`;
     
    document.getElementById("category").textContent = products[productId].category;
    document.getElementById("description").textContent = products[productId].description;
    

    // -------- PRELOAD AND FADE-IN MAIN IMAGE --------
    const mainImgElem = document.getElementById("MainImg");
    
    const mainImageUrl = products[productId].images[0];
    const img = new Image();
    img.src = mainImageUrl;

    img.onload = () => {
        mainImgElem.src = mainImageUrl;
        mainImgElem.style.opacity = "1"; // fade in after fully loaded
    };

    
    //display the four small images
    const smallImages = document.querySelectorAll(".small-img");
    smallImages.forEach((img, index) => {
        if(products[productId].images[index]) {
            img.src = products[productId].images[index];
        }
    });
}


// -------- CHANGE MAIN IMAGE ON CLICK --------

const MainImg = document.getElementById("MainImg");
const smallimg = document.querySelectorAll(".small-img");

smallimg.forEach(img => {
    img.addEventListener("click", () => {


       // remove active from all thumbnail wrappers
        document.querySelectorAll(".small-img-col").forEach(col => {
            col.classList.remove("active");
        });

        // add active to clicked image's wrapper
        img.closest(".small-img-col").classList.add("active");

        // update main image
        MainImg.src = img.src;
    });
});

// default active thumbnail
if (smallimg.length > 0) {
    smallimg[0].closest(".small-img-col").classList.add("active");
}



// Add to Cart
const addToCartBtn = document.querySelector(".normal"); // your "Add To Cart" button
const qtyInput = document.querySelector("input[type='number']"); // quantity input

addToCartBtn.addEventListener("click", () => {
    // Get current product info
    const productTitle = document.getElementById("title").textContent;
    
    const productPrice = Number(
        document.getElementById("price").textContent.replace("₹", "")
    );
    const productImg = document.getElementById("MainImg").src;
    const quantity = parseInt(qtyInput.value);

    // Create product object
    const cartItem = {
        title: productTitle,
        price: productPrice,
        image: productImg,
        quantity: quantity
    };

    // Get current cart from localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product already exists in cart
    const existingIndex = cart.findIndex(item => item.title === productTitle && item.image === productImg);
    if (existingIndex !== -1) {
        // Update quantity if same product & image already in cart
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push(cartItem);
    }

    // Save back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));


    // Notify all pages that cart changed
    document.dispatchEvent(new Event("cartUpdated"));

    alert("Product added to cart!");
});








