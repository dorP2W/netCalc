import React, { useState } from 'react'
import '../styles/input.css'

function Input() {
    const [wallLength, setWallLength] = useState(0)
    const [wallHight, setWallHight] = useState(0)
    const [koterLength, setKoter1] = useState(0)
    const [koterHight, setKoter2] = useState(0)
    const [pciaLength, setPcia1] = useState(0);
    const [pciaHight, setPcia2] = useState(0);
    const [netHightF, setNetHightF] = useState(0);
    const [y1, setY1] = useState(0);
    const [y2, setY2] = useState(0);
    const [x11, setX11] = useState(0);
    const [x12, setX12] = useState(0);
    const [x13, setX13] = useState(0);
    const [x14, setX14] = useState(0);
    const [x15, setX15] = useState(0);
    const [x21, setX21] = useState(0);
    const [x22, setX22] = useState(0);
    const [x23, setX23] = useState(0);
    const [x24, setX24] = useState(0);
    const [x25, setX25] = useState(0);

    function calcNets(){
        let netHight = 5+(Math.floor((wallHight-5)/pciaHight)*pciaHight) +((wallHight-(Math.floor((wallHight-5)/pciaHight)*pciaHight)-5)+ (110*koterHight)) ;
        setNetHightF(netHight);
        setY1(Math.floor((wallHight-5)/pciaHight)*pciaHight);
        setY2((wallHight-(Math.floor((wallHight-5)/pciaHight)*pciaHight)-5)+ (110*koterHight));

        //
        //(wallLength-(x3*n)-(60*koter))/n = x1
        setX11(Math.floor(((wallLength-(60*koterLength)-(5*2))/2)/pciaLength)*pciaLength);
        setX21(wallLength-(x11*2)-(5*2));
        setX12(Math.floor(((wallLength-(60*koterLength)-(5*3))/3)/pciaLength)*pciaLength);
        setX22(wallLength-(x12*3)-(5*3));
        setX13(Math.floor(((wallLength-(60*koterLength)-(5*4))/4)/pciaLength)*pciaLength);
        setX23(wallLength-(x13*4)-(5*4));
        setX14(Math.floor(((wallLength-(60*koterLength)-(5*5))/5)/pciaLength)*pciaLength);
        setX24(wallLength-(x14*5)-(5*5));
        setX15(Math.floor(((wallLength-(60*koterLength)-(5*6))/6)/pciaLength)*pciaLength);
        setX25(wallLength-(x15*6)-(5*6));
    }

    function setV(){
      setWallLength(document.getElementById(wallL).value)
      setWallHight(document.getElementById(wallH).value)
      setKoter1((document.getElementById(horKoter).value)/10)
      setKoter2((document.getElementById(verKoter).value)/10)
      setPcia1(document.getElementById(horSpace).value)
      setPcia2(document.getElementById(verSpace).value)
    }

    return (
      <div>
        <div className='input-grid'>
            <input id='wallL' type='number' onChange={(e)=>{setWallLength(e.target.value)}} placeholder='wall length'/>
            <input id='wallH' type='number' onChange={(e)=>{setWallHight(e.target.value)}} placeholder='wall hight'/>
            <input id='horKoter' type='number' onChange={(e)=>{setKoter1(e.target.value/10)}} placeholder='Horizontal Koter'/>
            <input id='verKoter' type='number' onChange={(e)=>{setKoter2(e.target.value/10)}} placeholder='Vertical Koter'/>
            <input id='horSpace' type='number' onChange={(e)=>{setPcia1(e.target.value)}} placeholder='Horizontal Spacing'/>        
            <input id='verSpace' type='number' onChange={(e)=>{setPcia2(e.target.value)}} placeholder='Vertical Spacing'/>        
            <button onClick={setV}>Set Values</button>
            <button onClick={calcNets}>Calc</button>
        </div>

      <table>
        <tr>
          <th>No. of Nets</th>
          <th>Koter</th>
          <th>Space</th>
          <th>X1</th>
          <th>X2</th>
          <th>X3</th>
          <th>Koter</th>
          <th>Space</th>
          <th>Y1</th>
          <th>Y2</th>
          <th>Y3</th>
        </tr>
        <tr>
          <td>2</td>
          <td>{koterLength}</td>
          <td>{pciaLength}</td>
          <td>{x11}</td>
          <td>{x21}</td>
          <td>5</td>
          <td>{koterHight}</td>
          <td>{pciaHight}</td>
          <td>{y1}</td>
          <td>{y2}</td>
          <td>5</td>
        </tr>
        <tr>
          <td>3</td>
          <td>{koterLength}</td>
          <td>{pciaLength}</td>
          <td>{x12}</td>
          <td>{x22}</td>
          <td>5</td>
          <td>{koterHight}</td>
          <td>{pciaHight}</td>
          <td>{y1}</td>
          <td>{y2}</td>
          <td>5</td>
        </tr>
        <tr>
          <td>4</td>
          <td>{koterLength}</td>
          <td>{pciaLength}</td>
          <td>{x13}</td>
          <td>{x23}</td>
          <td>5</td>
          <td>{koterHight}</td>
          <td>{pciaHight}</td>
          <td>{y1}</td>
          <td>{y2}</td>
          <td>5</td>
        </tr>
        <tr>
          <td>5</td>
          <td>{koterLength}</td>
          <td>{pciaLength}</td>
          <td>{x14}</td>
          <td>{x24}</td>
          <td>5</td>
          <td>{koterHight}</td>
          <td>{pciaHight}</td>
          <td>{y1}</td>
          <td>{y2}</td>
          <td>5</td>
        </tr>
        <tr>
          <td>6</td>
          <td>{koterLength}</td>
          <td>{pciaLength}</td>
          <td>{x15}</td>
          <td>{x25}</td>
          <td>5</td>
          <td>{koterHight}</td>
          <td>{pciaHight}</td>
          <td>{y1}</td>
          <td>{y2}</td>
          <td>5</td>
        </tr>
      </table>

      
    </div>

  )
}

export default Input