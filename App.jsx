/* import Button from "./components/button.jsx"; 
function App() { 
  return ( 
    <div> 
      <Button label="Click Me" /> 
      <Button label="Submit" /> 
    </div> 
  ); 
}
  export default App; */
 
import { PersonalBio, Greeting, Counter, HobbiesList, WelcomeMessage, ClickCounter, ShowHideText, Timer } from "./miniproj.jsx";

function App() {
  const myHobbies = ["Coding", "Gaming", "Reading", "Music", "Traveling"];

  return (
    <div>
      {/* 1. Personal Bio */}
      <PersonalBio
        name="Jai"
        age={22}
        bio="A passionate developer who loves building web applications with React."
      />

      {/* 2. Greeting App */}
      <Greeting name="Jai" bgColor="#e91e63" />

      {/* 3. Simple Counter */}
      <Counter />

      {/* 4. Hobbies List */}
      <HobbiesList hobbies={myHobbies} />

      {/* 5. Welcome Message */}
      <WelcomeMessage />

      {/* 6. Click Counter (Class Component) */}
      <ClickCounter />

      {/* 7. Show/Hide Text */}
      <ShowHideText show={true} />

      {/* 8. Timer (Class Component) */}
      <Timer />
    </div>
  );
}

export default App;