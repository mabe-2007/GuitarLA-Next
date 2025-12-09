import Link from "next/link"
import Layout from "../../components/layout"
export default function Pagina404() {
  return (
    <Layout title="Página NO Encontrada">
        <p className="error">Página NO Encontrada</p>
        <Link className="error-enlace" href='/'>
            Ir al Inicio
        </Link>
    </Layout>
  )
}

 
