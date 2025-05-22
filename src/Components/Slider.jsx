import React, { useState } from 'react';

const Slider = () => {

    const images = [
        "https://media.istockphoto.com/id/1435602229/photo/close-up-of-red-mangoes.jpg?s=612x612&w=0&k=20&c=a2uO7Ly-irGjtfqZC0ZTt9ps_Sh8S3a6ulf-TMRebao=",
        "https://media.istockphoto.com/id/1435602408/photo/close-up-red-mango-fruits.jpg?s=612x612&w=0&k=20&c=TUPbAzolmum0R7REDWa6rWywk0wtJC3bjj1wT8kso3I=",
        "https://media.istockphoto.com/id/639045222/photo/tropical-paradise-exotic-mango-fruit-riping-on-the-tree.jpg?s=612x612&w=0&k=20&c=U7HAAghCSbHCP6aoqZAJi1cD9ZkGU5KCvWTwqId1xRE=",
        "https://media.istockphoto.com/id/1252399418/photo/ripe-mango-fruit-on-tree.jpg?s=612x612&w=0&k=20&c=uKcJFG1rP7ghpZjL_l4sLWKAM1lZVUuaDcHVqOBxByM=",
        "https://media.istockphoto.com/id/1435602573/photo/bunch-of-red-mangoes-on-tree.jpg?s=612x612&w=0&k=20&c=OXcx37Rv562RpMJY_H5_nPOsfN8CYHuQpHGUGmsh2vM=",
        "https://media.istockphoto.com/id/1352971481/photo/bunch-of-green-mango-hanging-on-the-mango-tree.jpg?s=612x612&w=0&k=20&c=v0dbb0s2A5N7b-3W8XAV-E4V4ZpMbXq1rTrmoX1eh8E=",
        "https://media.istockphoto.com/id/1323122903/photo/the-mango-hanging.jpg?s=612x612&w=0&k=20&c=4VLaJ6hSjveJN__RGxJ_PJeBmJR9W1kGUbxC4jN5wdc=",
        "https://media.istockphoto.com/id/1402688336/photo/the-mango-trees-in-the-orchard.jpg?s=612x612&w=0&k=20&c=dGPeZ3t76M_CWozjvTTVgo9ibFHtjCLmLRUK04WcNTc="
    ];

    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
            setCurrent((prev) => (prev - 1 + images.length) % images.length);
        };


    return (
        <div className='md:max-w-10/12 mx-auto p-2 md:p-0 my-5'>
            <div >
                <img
                    src={images[current]}
                    alt="slider"
                    className=' w-full lg:h-[700px] rounded-2xl object-cover'
                />
                <div>
                    <button className='text-7xl md:text-8xl lg:text-9xl  absolute text-white top-35 md:top-80 lg:top-96' onClick={prevSlide}>⇦</button>
                    <button  className='text-7xl md:text-8xl lg:text-9xl   absolute text-white top-35 right-2 md:right-22 md:top-80 lg:right-42 lg:top-96' onClick={nextSlide} >⇨</button>
                </div>
            </div>
        </div>
    );
};

export default Slider;
