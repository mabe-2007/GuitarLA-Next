import Image from "next/image"
import Link from "next/link"
// con el useRouter se puede hacer los links para redirecionar a digerentes paginas sin el no se podria IMPORTANTE
import { useRouter } from "next/router"
import styles from '../src/styles/header.module.css'
export default function Header() {
    const router = useRouter()
    console.log(router)
    return (
        <header className={styles.header}>
            <div className={`contenedor ${styles.barra}`}>
            {/* Se añade el link para que cuando le de click en la img se rediriga al inicio de pagina*/}
            <Link href={'/'}>   
                <Image src="/img/logo.svg" width={300} height={40} alt="imagen logotipo"/>
            </Link>

            <nav className={styles.navegacion}>
                <Link href="/" className={ router.pathname === '/' ? styles.active : ''}>
                    Inicio
                </Link>
                <Link href="/nosotros" className={ router.pathname === '/nosotros' ? styles.active : ''}>
                    Nosotros
                </Link>
                <Link href="/tienda" className={ router.pathname === '/tienda' ? styles.active : ''}>
                    Tienda
                </Link>
                <Link href="/blog" className={ router.pathname === '/blog' ? styles.active : ''}>
                    Blog
                </Link>
                <Link href="/carrito">
                    <Image width={30} height={25} src="/img/carrito.jpg" alt="Imagen carrito"/>
                
                </Link>
                
            </nav>
            </div>
        </header>
    )
}