import Recepti from "../types";

interface HomePageProps {
    podatki: Recepti[];
    spremeniPodrobnosti: (novaPodrobnost: string) => void;
    spremeniStran: (novaStran: string) => void;
}

export default function HomePage(props: HomePageProps) {
    return (
        <div>
            <h1>Dodaj recept: </h1>
                <button onClick={() => props.spremeniStran('dodaj')}>Dodaj</button>
            <h1>Vsi recepti:</h1>
            <ul>
            {
                props.podatki.map((recept) => (
                    <li key={recept.id}>
                        <p>{recept.naslov}</p>
                        <p>{recept.kratekOpis}</p>
                        <button onClick={() => props.spremeniPodrobnosti(recept.id)}> Podrobnosti</button>
                        <hr />
                    </li>
                ))
            }
            </ul>
        </div>
    )
}