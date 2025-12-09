import Layout from "../../components/layout";
import Image from "next/image";
import styles from '../styles/nosotros.module.css'

// link para que nos redirija a una paginna en este caso nosotros
export default function Nosotros() {
    return (
        <Layout
            title={'Nosotros'}
            description={"Sobre nosotros, GuitarLA, tienda de musica"}
        >
           <main className="contenedor">
                <h1 className="heading">Nosotros</h1>
                <div className={styles.contenido}>
                    <Image src="/img/nosotros.jpg" width={1000} height={800} alt="Imagen sobre nosotros"/>
                    <div>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.</p>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. </p>
                    </div>
                </div>
           </main>
        </Layout>
    )
    
}