import Layout from "../../../components/layout"
import Image from "next/image"
import { formatearFecha } from '../../../utils/helpers'
import styles from '../../styles/blog.module.css'
import { BlocksRenderer } from "@strapi/blocks-react-renderer"

export default function Post({post}) {
    const { titulo, contenido, imagen, publishedAt } = post[0]
  return (
    <Layout title={titulo}>
        <article className={`${styles.post} ${styles ['mt-3']}`}>
            <Image src={imagen.url} width={1000} height={600} alt={`imagen blog ${titulo}`}/>
            <div className={styles.contenido}>
                <h3>{titulo}</h3>
                <p className={styles.fecha}>{formatearFecha(publishedAt)}</p>
                <div className={styles.texto}>
                    <BlocksRenderer 
                        content={contenido}
                    />
                </div> 
            </div>
        </article>
    </Layout>
  )
}

export async function getServerSideProps({query:{url}}){
    const respuesta = await fetch(`${process.env.API_URL}/posts?filters[url]=${url}&populate=imagen`)
    const { data: post } = await respuesta.json()
    // console.log(data)
    return{
        props:{
            post
        }
    }
}


