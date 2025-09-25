import React, { Component } from 'react'

export class Todo extends Component {
  constructor(props){
    super(props);
    this.state={val:"",list:[]};
  }
  change=e=>this.setState({val:e.target.value});
  add=()=>{
    if(!this.state.val.trim()) return;
    this.setState(s=>({
      list:[...s.list,s.val],
      val:""
    }))
  }
  del=i=>{
    this.setState(s=>{
      const arr=[...s.list];
      arr.splice(i,1);
      return{list:arr}
    })
  }
  render() {
    const{val,list}=this.state;
    return (
      <div style={{padding:"20px",fontFamily:"Arial"}}>
        <input value={val} onChange={this.change} style={{padding:"5px",marginRight:"5px",width:"200px",border:"2px solid grey",borderRadius:"4px",fontSize:"14px"}}/>
        <button onClick={this.add} style={{padding:"5px 10px",background:"green",color:"white",borderRadius:"4px",fontSize:"14px"}}>
          add</button>
        <ul style={{padding:0}}>
          {list.map((x,i)=>(
            <li key={i} style={{margin:"6px 0",padding:"6px 10px",border:"1px solid grey",borderRadius:"4px",display:"flex",justifyContent:"space-between",alignItems:"center",width:"240px"}}>
              {x}<button onClick={()=>this.del(i)} style={{padding:"3px 8px",background:"red",color:"white",borderRadius:"3px",}}>
                x</button></li>
          ))}
        </ul>
      </div>
    )
  }
}

export default Todo
