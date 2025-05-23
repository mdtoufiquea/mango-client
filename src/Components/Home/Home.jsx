import React from 'react';
import Slider from '../Slider';
import NewPlants from '../NewPlants';
import { Helmet } from 'react-helmet-async';

const Home = () => {
    
    return (
        <div>
            <Helmet>
                <title>Mango</title>
            </Helmet>
        <Slider></Slider>
        <NewPlants></NewPlants>
        </div>
    );
};

export default Home;<h1>home</h1>