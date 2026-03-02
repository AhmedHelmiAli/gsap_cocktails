import React from 'react';
import gsap from 'gsap';
import {ScrollTrigger, SplitText} from 'gsap/all';

gsap.registerPlugin(ScrollTrigger,SplitText);

const App = () => {
    return (
        <div className='flex-center h-screen'>
            <p className='text-indigo-100 font-medium'>Hello World!</p>
        </div>
    );
};

export default App;