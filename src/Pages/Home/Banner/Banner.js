// import React, { useState } from 'react';
// import { Carousel } from 'react-bootstrap';

// import banner2 from '../../../images/banner/banner-2.png';
// import banner3 from '../../../images/banner/banner-3.jpg';

// const Banner = () => {
//     const [index, setIndex] = useState(0);

//     const handleSelect = (selectedIndex, e) => {
//         setIndex(selectedIndex);
//     };
//     return (
//         <Carousel activeIndex={index} onSelect={handleSelect}>
//             <Carousel.Item>
//                 <img
//                     className="d-block w-100"
//                     src={banner2}
//                     alt="Second slide"
//                 />

//                 <Carousel.Caption>
//                     <h3></h3>
//                     <p></p>
//                 </Carousel.Caption>
//             </Carousel.Item>
//             <Carousel.Item>
//                 <img
//                     className="d-block w-100"
//                     src={banner3}
//                     alt="Third slide"
//                 />

//                 <Carousel.Caption>
//                 </Carousel.Caption>
//             </Carousel.Item>
//         </Carousel>
//     );
// };

// export default Banner;


import React, { useState } from 'react';
import { Carousel } from 'react-bootstrap';

import banner2 from '../../../images/banner/banner-2.png';
import banner3 from '../../../images/banner/banner-3.jpg';

const imageStyle = {
    height: '70vh',
    objectFit: 'cover',
    objectPosition: 'center'
};

const Banner = () => {
    const [index, setIndex] = useState(0);

    const handleSelect = (selectedIndex) => {
        setIndex(selectedIndex);
    };

    return (
        <Carousel activeIndex={index} onSelect={handleSelect}>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    style={imageStyle}
                    src={banner2}
                    alt="Open book"
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                    className="d-block w-100"
                    style={imageStyle}
                    src={banner3}
                    alt="Bookshelf"
                />
            </Carousel.Item>
        </Carousel>
    );
};

export default Banner;