function ProductCard ({title, price, description, image }){

    const handleClick = () => {
        alert (`Product: ${title}\nPrice: ${price}\n${description}`);
    };

    return (
        <div className="border p-4 rounded-lg shadow-md text-center">
            <img src={image} alt={title} className="w-full mb-2"/>
            <h2 className="text-xl font-bold">{title}</h2>
            <p className="text-gray-500">{description}</p>
            <p className="text-green-600 font-semibold">{price} EGP</p>
            <button onClick={handleClick}
                    className="mt-2 bg-blue-500 text-white px-4 py-2 rounded">
                Show Details
            </button>
        </div>   
    );
}

export default ProductCard;