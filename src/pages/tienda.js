import Layout from "../../components/layout";
import Guitarra from "../../components/guitarra";
import styles from "../styles/grid.module.css"

// link para que nos redirija a una paginna en este caso nosotros
export default function Tienda({guitarras}) {
    // console.log(guitarras)
    return (
        <Layout
            title={'Tienda'}
            description={"Tienda virtual, venta de  guitarras, instrumentos, GuitarLA"}
        >
            <main className="contenedor">
                <h1 className="heading">Nuestra Colección</h1>
                <div className={styles.grid}>
                    {guitarras?.map(guitarra =>(
                        <Guitarra
                            key={guitarra.id}
                            guitarra={guitarra}
                        />
                    ))}
                </div>
            </main>
        </Layout>
    ) 
}

// export async function getStaticProps() {
//     const respuesta = await fetch(`${process.env.API_URL}/guitarras`)
//     const {data:guitarras} = await respuesta.json()
//     // console.log(guitarras)
//     return{
//         props:{
//             guitarras
//         }

//     }
// }

// ------------------Guitarras----------------------
export async function getServerSideProps() {
    const respuesta = await fetch(`${process.env.API_URL}/guitarras?populate=*`)
    const {data:guitarras} = await respuesta.json()
    // console.log(guitarras)
    return{
        props:{
            guitarras
        }

    }
}