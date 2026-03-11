import React from 'react'

export default function App() {
  return (
    <form>
      Name:<br /><br />
      <input type="text" placeholder="Enter name" /><br /><br />

      Email:<br /><br />
      <input type="email" placeholder="Enter email" /><br /><br />

      Rating:<br /><br />
      <input type="radio" name="rate" /> Good
      <input type="radio" name="rate" /> Average
      <input type="radio" name="rate" /> Poor
      <br /><br />

      Feedback:<br /><br />
      <textarea placeholder="Write feedback"></textarea>
      <br /><br />

      <input type="submit" value="Submit" />

    </form>

  )
};



