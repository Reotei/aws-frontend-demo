import React,{useState, useEffect} from 'react';
import "./dashboard.css";
import Navbar from "..//Navbar.jsx";

const Dashboard = () => {
    const [repositories, setRepositories] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestedRepositories, setSuggestedRepositories] = useState([]);
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        const userId = localStorage.getItem("userId");

        const fetchRepositories = async () => {
            try{
            const response = await fetch (`http://localhost:3002/repo/user/${userId}`);
            const data = await response.json();
            setRepositories(data.repositories);
        }catch (err) {
            console.error("error while fetching repos:", err)
        }
        };

        const fetchSuggestedRepositories = async () => {
            try {
            const response = await fetch (`http://localhost:3002/repo/all`);
            const data = await response.json();
            setSuggestedRepositories(data);
            console.log(data);
            
            }catch (err) {
                console.error("error while fetching suggested repos:", err)
            }
        };


        fetchRepositories();
        fetchSuggestedRepositories();
    },[]);

    useEffect(() => {
        if(searchQuery == "") {
            setSearchResults(repositories);
        } else {
            const filteredRepo = repositories.filter((repo) => 
                repo.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
            setSearchResults(filteredRepo);
        }
    },[searchQuery, repositories]);

    return (
        <>
        <Navbar/>
        <section id="dashboard">
            <aside>
                <h3>Sugegsted repo</h3>
                {suggestedRepositories.map((repo) => {
                    return (
                    <div key={repo._id}>
                        <h4>{repo.name}</h4>
                        <h4>{repo.description}</h4>
                    </div>)
                })}
            </aside>
            <main>
                <h2>Your repo</h2>
                <div id="search">
                    <input type="text" value={searchQuery} placeholder='search..' onChange={(e) => setSearchQuery(e.target.value)}></input>
                     </div>
                {searchResults.map((repo) => {
                    return (
                    <div key={repo._id}>
                        <h4>{repo.name}</h4>
                        <h4>{repo.description}</h4>
                    </div>)
                })}
            </main>
            <aside>
                <h3>upcoming events</h3>
                <ul>
                    <li>
                        <p>tech conference</p>
                    </li>
                    <li>
                        <p>react summit</p>
                    </li>
                </ul>
            </aside>
        </section>
        </>
    )
}

export default  Dashboard;
