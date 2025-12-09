import Layout from "../../components/layout";
import Post from "../../components/post";
import styles from '../styles/grid.module.css'

// link para que nos redirija a una paginna en este caso nosotros
export default function Blog({posts}) {
    // console.log(posts)
    return (
        <Layout
            title={'Blog'}
            description={"Blog de música, venta de guitarras, consejos, cursos, GuitarLA"}
        >
            <main className="contenedor"> 
                <h1 className="heading">Blog</h1>
                <div className={styles.grid}>
                    {posts?.map(post => (
                        <Post
                            key={post.id}
                            post={post}
                        />
                    ))}
                </div>

            </main>
        </Layout>
    )   
}

export async function getServerSideProps() {
    const respuesta = await fetch(`${process.env.API_URL}/posts?populate=*`)
    const {data:posts} = await respuesta.json()
    // console.log(guitarras)
    return{
        props:{
            posts
        }

    }
}