import Image from "next/image"
import Link from "next/link"
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import styles from '../src/styles/blog.module.css'
import { formatearFecha } from '../utils/helpers'

export default function Post({post}){
    // console.log(post)
    const { contenido, imagen, titulo, url, publishedAt } = post;
    // console.log(imagen)
  return (
    <article>
      <Image src={imagen.formats.medium.url} width={600} height={400} alt={`imagen blog ${titulo}`}/>
      <div className={styles.contenido}>
        <h3>{titulo}</h3>
        <p className={styles.fecha}>{formatearFecha(publishedAt)}</p>
        <div className={styles.resumen}>
            <BlocksRenderer 
                content={contenido}
            />
        </div>
        <Link  className={styles.enlace} href={`/blog/${url}`}>
            Leer post
        </Link>
        
       
      </div>
    </article>
  )
}


