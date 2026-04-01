import LaptopImg from "./assets/photos/laptop.jfif";
import PhoneImg from "./assets/photos/phone.jpg";
import headphoneImg from "./assets/photos/headphone.webp";
import keyboardImg from "./assets/photos/keyboard.jpg";
import mouseImg from "./assets/photos/mouse.webp";


const products = [
    {
        id: 1,
        title: "Labtop",
        price: 15000,
        description: "High performance laptop",
        image:LaptopImg
    },
    {
         id: 2,
        title: "Phone",
        price: 10000,
        description: "smart phone with profissional camera",
        image:PhoneImg
    },
    {
         id: 3,
        title: "Headphones",
        price: 500,
        description: "noise cancelling",
        image: headphoneImg
    },
    {
         id: 4,
        title: "Keyboard",
        price: 800,
        description: "mechanical keyboard",
        image: keyboardImg
    },
    {
         id: 5,
        title: "Mouse",
        price: 300,
        description: "wireless mouse",
        image: mouseImg
    }
];

export default products;