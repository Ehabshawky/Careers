import { ImgHTMLAttributes } from 'react';

export default function ApplicationLogo(props: ImgHTMLAttributes<HTMLImageElement>) {
    return (
        <img
            {...props}
            src="/images/partners/edrak_logo.png" 
            alt="Edrak Logo"
            className={`object-contain ${props.className || ''}`} 
        />
    );
}