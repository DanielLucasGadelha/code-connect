import styles from '@/components/aside.module.css';
import logo from './logo.png'
import Image from 'next/image';

export const Aside = () => {
    return (<aside className = {styles.aside}>
        <Image src={logo} alt="Code Connect Icon" />
    </aside>)
};