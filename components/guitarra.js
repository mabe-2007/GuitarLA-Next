import Image from "next/image";
import Link from "next/link";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import styles from '../src/styles/guitarras.module.css'


export default function Guitarra({ guitarra }) {
  const { descripcion, imagen, nombre, precio, url } = guitarra
  // console.log(imagen)
  return (
    <div className={styles.guitarra}>
      <Image
        src={imagen.formats.medium.url}
        // src={imagen}
        width={600}
        height={400}
        alt={`${nombre}`}
      />
      <div className={styles.contenido}>
        <h3>{nombre}</h3>
        <div className={styles.descripcion}>
          <BlocksRenderer 
          content={descripcion}
          />
        </div>
        <p className={styles.precio}>${precio}</p>
        <Link className={styles.enlace} href={`/guitarras/${url}`}>
          
            Ver producto    
          
        </Link>
      </div>
    </div>
  );
}
