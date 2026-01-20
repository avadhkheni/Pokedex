# 🎮 Pokédex - React Application

A modern, interactive Pokédex application built with React and Vite that allows users to browse and explore information about the first 151 Pokémon from Generation 1.

![React](https://img.shields.io/badge/React-19.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-7.2.4-purple)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

## 📋 Table of Contents
- [Features](#features)
- [How It Works](#how-it-works)
- [React Methods & Hooks Used](#react-methods--hooks-used)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Integration](#api-integration)
- [Technologies Used](#technologies-used)

## ✨ Features

- **Browse 151 Pokémon**: View all Generation 1 Pokémon with their complete information
- **Search Functionality**: Search Pokémon by name or Pokédex number
- **Detailed Information**: View stats, types, abilities, moves, and multiple sprite variations
- **Move Details**: Click on any move to see its description in a modal
- **Responsive Design**: Mobile-friendly interface with a hamburger menu for smaller screens
- **Local Storage Caching**: Reduces API calls by caching Pokémon and move data locally
- **Loading States**: Smooth loading indicators while fetching data

## 🔧 How It Works

### 1. **Component Architecture**
The application is built using a modular component structure:

- **App.jsx**: Main component that manages global state and renders the layout
- **Header.jsx**: Navigation header with menu toggle for mobile devices
- **SideNav.jsx**: Sidebar navigation with search and Pokémon list
- **PokeCard.jsx**: Main display card showing detailed Pokémon information
- **TypeCard.jsx**: Displays Pokémon type badges
- **Modal.jsx**: Popup modal for displaying move descriptions

### 2. **State Management**
The app uses React's `useState` hook to manage:
- Selected Pokémon (which Pokémon is currently displayed)
- Side menu visibility (for mobile responsiveness)
- Loading states (for API calls)
- Pokémon data and move data
- Search input values

### 3. **Data Fetching**
The application fetches data from the [PokéAPI](https://pokeapi.co/):
- **Pokémon Data**: Fetches complete information about each Pokémon
- **Move Data**: Fetches detailed descriptions for each move
- **Caching Strategy**: Stores fetched data in localStorage to minimize API calls

### 4. **Search & Filter**
The search functionality allows users to:
- Search by Pokédex number (e.g., "001", "025")
- Search by Pokémon name (e.g., "Bulbasaur", "Pikachu")
- Real-time filtering as you type

## 🎣 React Methods & Hooks Used

### **1. useState**
Used throughout the application for managing component state:

```javascript
const [selectedPokemone, setSelectedPokemone] = useState(0)
const [showSideMenu, setShowSideMenu] = useState(true)
const [data, setData] = useState(null)
const [loading, setLoading] = useState(false)
const [searchValue, setSearchValue] = useState("")
```

**Purpose**: Manages dynamic data that changes based on user interaction.

### **2. useEffect**
Used for side effects and data fetching:

```javascript
useEffect(() => {
    // Fetch Pokémon data when selectedPokemone changes
    // Check localStorage cache first
    // If not cached, fetch from API
    // Save to cache after fetching
}, [selectedPokemone])
```

**Purpose**: 
- Fetches Pokémon data when a new Pokémon is selected
- Implements caching logic with localStorage
- Runs only when dependencies change (selectedPokemone)

### **3. Props Passing**
Components communicate through props:

```javascript
<PokeCard selectedPokemone={selectedPokemone} />
<SideNav 
    selectedPokemone={selectedPokemone}
    setSelectedPokemone={setSelectedPokemone}
    handleCloseMenu={handleCloseMenu}
    showSideMenu={showSideMenu}
/>
```

**Purpose**: Shares state and functions between parent and child components.

### **4. Event Handlers**
Custom functions handle user interactions:

```javascript
function handleToggleMenu() {
    setShowSideMenu(!showSideMenu)
}

function handleCloseMenu() {
    setShowSideMenu(true)
}
```

**Purpose**: Manages menu toggling for mobile responsiveness.

### **5. Conditional Rendering**
Displays different UI based on state:

```javascript
if (loading) {
    return <div><h4>Loading...</h4></div>
}

{skill && <Modal>...</Modal>}
```

**Purpose**: Shows loading states and conditionally renders modals.

### **6. Array Methods (map, filter)**
Renders lists and filters data:

```javascript
// Filtering Pokémon based on search
const filteredpokemon = first151Pokemon.filter((ele, eleIndex) => {
    if (getFullPokedexNumber(eleIndex).includes(searchValue)) return true
    if (ele.toLowerCase().includes(searchValue.toLowerCase())) return true
    return false
})

// Mapping over arrays to render components
{stats?.map((statObj, statIndex) => (
    <div key={statIndex}>
        <p>{statObj.stat?.name}</p>
        <h4>{statObj.base_stat}</h4>
    </div>
))}
```

**Purpose**: Dynamically renders lists and implements search functionality.

### **7. Async/Await**
Handles asynchronous API calls:

```javascript
async function fetchPokemonData() {
    setLoading(true)
    try {
        const res = await fetch(finalUrl)
        const pokemonData = await res.json()
        setData(pokemonData)
    } catch (err) {
        console.log(err)
    } finally {
        setLoading(false)
    }
}
```

**Purpose**: Fetches data from the PokéAPI and handles loading states.

### **8. LocalStorage API**
Implements caching mechanism:

```javascript
// Check cache
let cache = {}
if (localStorage.getItem("pokedex")) {
    cache = JSON.parse(localStorage.getItem("pokedex"))
}

// Save to cache
localStorage.setItem("pokedex", JSON.stringify(cache))
```

**Purpose**: Stores fetched data to reduce API calls and improve performance.

## 📁 Project Structure

```
pokedex/
├── public/
│   └── pokemon/          # Pokémon images (001.png - 151.png)
├── src/
│   ├── components/
│   │   ├── Header.jsx    # Navigation header
│   │   ├── SideNav.jsx   # Sidebar with search and list
│   │   ├── PokeCard.jsx  # Main Pokémon display card
│   │   ├── TypeCard.jsx  # Type badge component
│   │   └── Modal.jsx     # Modal for move details
│   ├── utils/
│   │   └── index.js      # Utility functions
│   ├── App.jsx           # Main application component
│   ├── App.css           # Application styles
│   ├── index.css         # Global styles
│   └── main.jsx          # Application entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🚀 Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/Pokedex.git
cd Pokedex
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open in browser**
Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 💻 Usage

1. **Browse Pokémon**: Click on any Pokémon in the sidebar to view its details
2. **Search**: Use the search bar to find Pokémon by name or number
3. **View Moves**: Click on any move to see its description in a modal
4. **Mobile Menu**: On mobile devices, use the hamburger menu to access the Pokémon list

## 🌐 API Integration

This project uses the [PokéAPI](https://pokeapi.co/) - a free RESTful Pokémon API.

**Endpoints Used:**
- `https://pokeapi.co/api/v2/pokemon/{id}` - Fetch Pokémon data
- Move URLs from Pokémon data - Fetch move descriptions

**Caching Strategy:**
- First request: Fetches from API and stores in localStorage
- Subsequent requests: Retrieves from localStorage cache
- Reduces API calls and improves performance

## 🛠️ Technologies Used

- **React 19.2.0**: JavaScript library for building user interfaces
- **Vite 7.2.4**: Fast build tool and development server
- **JavaScript (ES6+)**: Modern JavaScript features
- **PokéAPI**: RESTful Pokémon API
- **LocalStorage**: Browser storage for caching
- **CSS3**: Styling and responsive design
- **Font Awesome**: Icons for UI elements

## 📱 Responsive Design

The application is fully responsive with:
- Desktop: Side navigation always visible
- Mobile: Hamburger menu with slide-out navigation
- Adaptive layouts for different screen sizes

## 🎨 Key Features Implementation

### **Caching System**
Reduces API calls by storing data in localStorage:
- Pokémon data cached after first fetch
- Move data cached after first view
- Automatic cache checking before API calls

### **Search Functionality**
Real-time search with dual criteria:
- Search by Pokédex number (001-151)
- Search by Pokémon name (case-insensitive)

### **Dynamic Data Loading**
- Loading states while fetching data
- Error handling for failed requests
- Smooth transitions between Pokémon

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the Pokémon data
- The Pokémon Company for the original Pokémon designs
- React and Vite teams for excellent development tools

---

**Built with ❤️ using React and Vite**
