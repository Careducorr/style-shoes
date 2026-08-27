import { Navigate, Outlet } from "react-router-dom";

function RotaAdmin() {

  const token = localStorage.getItem("token");
  const usuarioSalvo = localStorage.getItem("usuarioLogado");

  if (!token || !usuarioSalvo) {
    return <Navigate to="/login" replace />;
  }

  try {

    const usuario = JSON.parse(usuarioSalvo);

    if (usuario.acesso !== "admin") {
      return <Navigate to="/" replace />;
    }

    return <Outlet />;

  } catch (erro) {

    console.error(
      "Erro ao validar usuário:",
      erro
    );

    localStorage.removeItem("usuarioLogado");
    localStorage.removeItem("token");

    return <Navigate to="/login" replace />;

  }

}

export default RotaAdmin;