import { Routes, Route } from "react-router-dom";
import Produtos from "../pages/Produtos";
import ProductDetails from "../pages/ProductDetails";
import CadastroUsuario from "../pages/CadastroUsuario";
import Login from "../pages/Login";
import Carrinho from "../pages/Carrinho";
import CompraProcesso from "../pages/CompraPrcesso";
import AguardandoPagamento from "../pages/Pagamento";
import RotaAdmin from "../components/RotaAdmin/RotaAdmin";
import PainelAdministrativo from "../pages/PainelAdministrativo/Painel";
import MenuMarcas from "../pages/PainelAdministrativo/MenuMarcas";
import MenuProdutos from "../pages/PainelAdministrativo/MenuProdutos";
import MenuRelatorios from "../pages/PainelAdministrativo/MenuRelatorios";
import CadastrarAdmin from "../pages/PainelAdministrativo/CadastrarAdmin"
import EmDesenvolvimento from "../pages/EmDesenvolvimento";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Produtos />} />
      <Route path="/produto/:id_produto/:id_cor" element={<ProductDetails />} />
      <Route path="/produtos" element={<Produtos />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<CadastroUsuario />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="/compra-processo" element={<CompraProcesso />} />
      <Route path="/pagamento" element={<AguardandoPagamento />} />
      <Route path="/compras" element={<EmDesenvolvimento />} />
      <Route path="/perfil" element={<EmDesenvolvimento />} />


      {/*rotas administrativas*/}

      <Route element={<RotaAdmin />}>
        <Route path="/painel-administrativo" element={<PainelAdministrativo/>}/>
      </Route>

      <Route element={<RotaAdmin />}>
        <Route path="/painel-administrativo/marcas" element={<MenuMarcas/>}/>
      </Route>

      <Route element={<RotaAdmin />}>
        <Route path="/painel-administrativo/produtos" element={<MenuProdutos/>}/>
      </Route>

      <Route element={<RotaAdmin />}>
        <Route path="/painel-administrativo/relatorios" element={<MenuRelatorios/>}/>
      </Route>

      <Route element={<RotaAdmin />}>
        <Route path="/painel-administrativo/cadastrar-administrador" element={<CadastrarAdmin/>}/>
      </Route>

    </Routes>
  );
}

export default AppRoutes;