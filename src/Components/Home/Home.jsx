import React from 'react';
import Slider from '../Slider';
import NewPlants from '../NewPlants';
import { Helmet } from 'react-helmet-async';
import Count from '../Count';
import Extra from '../Extra';

const Home = () => {
    
    return (
        <div>
            <Helmet>
                <title>Mango</title>
            </Helmet>
        <Slider></Slider>
        <NewPlants></NewPlants>
        <Count></Count>
        <Extra></Extra>
        </div>
    );
};

export default Home;<h1>home</h1>