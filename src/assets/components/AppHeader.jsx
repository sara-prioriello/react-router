import { Link, NavLink } from "react-router"
import HomePage from "../../pages/HomePage"
import ChiSiamo from "../../pages/ChiSiamo"
import Prodotti from "../../pages/Prodotti"
import { BudgetProvider, useBudget } from "../../contexts/Budgetcontext"

export default function AppHeader() {

    const { budgetMode, setBudgetMode } = useBudget(false)
    return (
        <>

            <header>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <div>
                            <a className="navbar-brand" href="#">Navbar</a>
                            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                                <span className="navbar-toggler-icon"></span>
                            </button>
                        </div>
                        <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup" >
                            <div className="navbar-nav">
                                <Link className="nav-link active" to="/" aria-current="page" href="#">Home</Link>
                                <Link className="nav-link" to="/ChiSiamo">Chi siamo</Link>
                                <Link className="nav-link" to="/Prodotti">Prodotti</Link>
                                <button className="nav-link btn btn-outline-primary" onClick={() => setBudgetMode(!budgetMode)}>
                                    {budgetMode ? "Disattiva Budget Mode" : "Attiva Budget Mode"}
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>

        </>
    )
}