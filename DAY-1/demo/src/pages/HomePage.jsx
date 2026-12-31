import Logos from "../components/Logos.jsx";
import Demo from "../components/Demo.jsx";
import IncrementButton from "../components/IncrementButton.jsx";
function HomePage(){
    return(
        <div class='p-8'>
            <h1 class="font-bold text-amber-500">My first React</h1>
            <Logos />
            <Demo />
            <IncrementButton startNumber={1} incrementNumber={100} />
            <IncrementButton startNumber={100} incrementNumber={10} />
            <IncrementButton startNumber={10} />

        </div>
    )
}
export default HomePage