function Demo(){
  const name="Amar"
  const x=100
  const y=500
  let a=["amar","agney","shivarama"]
  let b=18
  
  return (
    <>
    <h1>Demo</h1>
    <p>Hello</p>
    <p>Its me {name}</p>
    <h3>i was wondering</h3>
    <h6>hello from the other sideeeeeeeee</h6>
    <p>{x}+{y}={x+y}</p>
    <p>{x}-{y}={x-y}</p>
    <p>{x}/{y}={x/y}</p>
    <p>{x}*{y}={x*y}</p>
    <p>Your Name has {name.length} letters</p>
    <ul><li>{a[0]}</li>
    <li>{a[1]}</li>
    <li>{a[2]}</li></ul>

    </>
  )
}
export default Demo