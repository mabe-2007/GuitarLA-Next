import { useState } from "react"
import Image from "next/image"
import styles from '../../styles/guitarras.module.css'
import { BlocksRenderer } from "@strapi/blocks-react-renderer"
import Layout from "../../../components/layout"

export default function Producto({guitarra, agregarCarrito}){ 
    // console.log(guitarra[0].nombre)
    const [cantidad, setCantidad] = useState(0)
    const { nombre, descripcion, imagen, precio } = guitarra[0]

    // console.log(guitarra[0])
    const handleSubmit = e=>{
        e.preventDefault()
        if (cantidad < 1) {
            alert('Cantidad no válida')
            return
        }
        // Costruir un objeto seleccionado(guitarra)
        const guitarraSeleccionada ={
            id: guitarra[0].id,
            imagen: imagen.url,
            nombre,
            precio,
            cantidad
        }
        // console.log(guitarraSeleccionada)
        // Pasando la información al contex
        agregarCarrito(guitarraSeleccionada)
    }

    return(
        <Layout title={`Guitarra ${nombre}`}>
        <div className={styles.guitarra}>
            <Image
                src={imagen.url}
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

                <form 
                    onSubmit={handleSubmit}
                    className={styles.formulario}
                >
                    <label htmlFor="cantidad">Cantidad</label>
                    <select id="cantidad"
                        onChange={e => setCantidad(+e.target.value)}
                    >
                       
                        <option value="0">-----Seleccione-----</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>

                    </select>
                    <input type="submit" value="Agreagar al carrito"/>
                </form>
            </div>
        </div>
        </Layout>
    )
}

export async function getStaticPaths() {
    const respuesta = await fetch(`${process.env.API_URL}/guitarras`)
    const { data } = await respuesta.json()
    // console.log(data)

    const paths = data.map(guitarra =>({
        params:{
            url:guitarra.url
        }

    }))
    console.log(paths)

        return{
            paths,
            fallback: false
        }   
}

export async function getStaticProps({params: { url }}) {
    const respuesta = await fetch(`${process.env.API_URL}/guitarras?filters[url]=${url}&populate=imagen`)
    const { data: guitarra } = await respuesta.json()
    return{
        props:{
            guitarra
        }
    } 
}

// export async function getServerSideProps({query: { url }}) {
//     // console.log(url)
//     // http://localhost:1337/api/
//     const respuesta = await fetch(`${process.env.API_URL}/guitarras?filters[url]=${url}&populate=imagen`)
//     const { data: guitarra } = await respuesta.json()
//     // console.log(data)
//     return{
//         props:{
//             guitarra
//         }
//     } 
// }