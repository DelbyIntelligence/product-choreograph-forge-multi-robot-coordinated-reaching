import{j as e}from"./query-vendor-RXh1_td0.js";import{r as j}from"./react-vendor-Bf6SdoLe.js";import{C as s,a as r,b as i,c as t,d as o,B as m}from"./index-CbncNOuh.js";import{B as n}from"./Badge-Ak3f_ADF.js";import{b,u as y,v,w as N,x as _,g as h,y as x}from"./ui-vendor-3dNZbYyK.js";import"./three-vendor-WZEOUA3L.js";function T(){const[d,p]=j.useState(null),c=(a,f)=>{navigator.clipboard.writeText(a),p(f),setTimeout(()=>p(null),2e3)},u=[{id:"getting-started",label:"Getting Started",icon:y},{id:"architecture",label:"Architecture",icon:v},{id:"api",label:"API Reference",icon:N},{id:"examples",label:"Examples",icon:_}],[l,g]=j.useState("getting-started");return e.jsx("div",{className:"min-h-screen bg-background text-foreground",children:e.jsxs("div",{className:"flex",children:[e.jsx("aside",{className:"w-64 border-r border-border sticky top-0 h-screen overflow-y-auto",children:e.jsxs("div",{className:"p-6 space-y-6",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"font-bold text-xl flex items-center gap-2",children:[e.jsx(b,{className:"w-5 h-5"}),"Documentation"]}),e.jsx("p",{className:"text-sm text-muted-foreground mt-1",children:"API Reference & Guides"})]}),e.jsx("nav",{className:"space-y-1",children:u.map(a=>e.jsxs("button",{onClick:()=>g(a.id),className:`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${l===a.id?"bg-primary/10 text-primary font-medium":"text-muted-foreground hover:bg-secondary hover:text-foreground"}`,children:[e.jsx(a.icon,{className:"w-4 h-4"}),a.label]},a.id))})]})}),e.jsx("main",{className:"flex-1 overflow-y-auto",children:e.jsxs("div",{className:"max-w-4xl mx-auto px-6 py-12 space-y-12",children:[l==="getting-started"&&e.jsxs("section",{className:"space-y-8 animate-slide-in",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold mb-4",children:"Getting Started"}),e.jsx("p",{className:"text-lg text-muted-foreground",children:"Set up ChoreographForge in minutes and start coordinating robots with AI."})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"Installation"}),e.jsx(t,{children:"Install the Python package via pip"})]}),e.jsx(o,{children:e.jsxs("div",{className:"relative",children:[e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:"pip install choreograph-forge"})}),e.jsx(m,{size:"icon",variant:"ghost",className:"absolute top-2 right-2",onClick:()=>c("pip install choreograph-forge","install"),children:d==="install"?e.jsx(h,{className:"w-4 h-4"}):e.jsx(x,{className:"w-4 h-4"})})]})})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"Quick Start"}),e.jsx(t,{children:"Basic usage example"})]}),e.jsx(o,{children:e.jsxs("div",{className:"relative",children:[e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`from choreograph_forge import ChoreographForge

# Initialize the planner
planner = ChoreographForge(model_path='pretrained/gnn_model.pt')

# Define robot states
robots = [
    {
        'position': [1.0, 0.5, 1.0],
        'velocity': [0.2, 0, 0.1],
        'goal': [8.0, 0.5, 8.0],
        'radius': 0.5,
        'priority': 0
    },
    {
        'position': [8.0, 0.5, 1.0],
        'velocity': [-0.2, 0, 0.1],
        'goal': [1.0, 0.5, 8.0],
        'radius': 0.5,
        'priority': 1
    }
]

# Predict collision risks
predictions = planner.predict(robots)
print(f"Max collision risk: {predictions['max_collision_risk']:.2%}")

# Plan collision-free trajectory
trajectory = planner.plan_trajectory(robots, num_steps=50, dt=0.1)
print(f"Planned {len(trajectory['trajectories'])} robot paths")`})}),e.jsx(m,{size:"icon",variant:"ghost",className:"absolute top-2 right-2",onClick:()=>c(`from choreograph_forge import ChoreographForge

# Initialize the planner
planner = ChoreographForge(model_path='pretrained/gnn_model.pt')`,"quickstart"),children:d==="quickstart"?e.jsx(h,{className:"w-4 h-4"}):e.jsx(x,{className:"w-4 h-4"})})]})})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"Running the Backend"}),e.jsx(t,{children:"Start the inference server"})]}),e.jsx(o,{className:"space-y-4",children:e.jsxs("div",{className:"relative",children:[e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
python python/server.py

# Server runs on http://localhost:8000`})}),e.jsx(m,{size:"icon",variant:"ghost",className:"absolute top-2 right-2",onClick:()=>c(`pip install -r requirements.txt
python python/server.py`,"backend"),children:d==="backend"?e.jsx(h,{className:"w-4 h-4"}):e.jsx(x,{className:"w-4 h-4"})})]})})]})]}),l==="architecture"&&e.jsxs("section",{className:"space-y-8 animate-slide-in",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold mb-4",children:"Architecture"}),e.jsx("p",{className:"text-lg text-muted-foreground",children:"Understanding the GNN-based collision prediction system."})]}),e.jsxs(s,{children:[e.jsx(r,{children:e.jsx(i,{children:"System Overview"})}),e.jsxs(o,{className:"space-y-4",children:[e.jsx("p",{className:"text-muted-foreground",children:"ChoreographForge uses a Graph Neural Network (GNN) to model interactions between robots. Each robot is represented as a node in a dynamic graph, with edges representing potential collision risks based on proximity and velocity."}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-4",children:[e.jsxs("div",{className:"p-4 bg-secondary/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Input Layer"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Robot position, velocity, goal, radius, priority"})]}),e.jsxs("div",{className:"p-4 bg-secondary/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Graph Construction"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"K-nearest neighbors (k=5) with distance-based edge features"})]}),e.jsxs("div",{className:"p-4 bg-secondary/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-2",children:"GNN Layers"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"3-layer GraphSAGE with 128-dim hidden features"})]}),e.jsxs("div",{className:"p-4 bg-secondary/50 rounded-lg",children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Output"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Per-robot collision risk + velocity adjustment vectors"})]})]})]})]}),e.jsxs(s,{children:[e.jsx(r,{children:e.jsx(i,{children:"Model Architecture"})}),e.jsx(o,{children:e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`CollisionGNN(
  node_features=7,     # [x, y, z, vx, vy, vz, radius]
  edge_features=4,     # [distance, rel_velocity, priority_diff, angle]
  hidden_dim=128,
  num_layers=3,
  output_dim=4         # [collision_risk, v_adj_x, v_adj_y, v_adj_z]
)

# Training Details:
- Dataset: 100K simulated multi-robot scenarios
- Loss: Weighted BCE (collision) + MSE (velocity adjustment)
- Optimizer: AdamW with cosine annealing
- Training time: ~6 hours on V100 GPU
- Validation accuracy: 94.2%`})})})]}),e.jsxs(s,{children:[e.jsx(r,{children:e.jsx(i,{children:"Tech Stack"})}),e.jsx(o,{children:e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-medium",children:"Backend"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(n,{variant:"secondary",children:"Python 3.10+"}),e.jsx(n,{variant:"secondary",children:"PyTorch 2.0"}),e.jsx(n,{variant:"secondary",children:"FastAPI"})]})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-medium",children:"Frontend"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(n,{variant:"secondary",children:"React 18"}),e.jsx(n,{variant:"secondary",children:"TypeScript"}),e.jsx(n,{variant:"secondary",children:"Three.js"})]})]}),e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx("span",{className:"font-medium",children:"ML Framework"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx(n,{variant:"secondary",children:"PyTorch Geometric"}),e.jsx(n,{variant:"secondary",children:"NumPy"})]})]})]})})]})]}),l==="api"&&e.jsxs("section",{className:"space-y-8 animate-slide-in",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold mb-4",children:"API Reference"}),e.jsx("p",{className:"text-lg text-muted-foreground",children:"Complete REST API documentation for the inference server."})]}),e.jsxs(s,{children:[e.jsx(r,{children:e.jsx(i,{children:"Base URL"})}),e.jsx(o,{children:e.jsx("code",{className:"bg-secondary px-3 py-1 rounded",children:"http://localhost:8000"})})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"POST /predict"}),e.jsx(t,{children:"Predict collision risks for current robot states"})]}),e.jsxs(o,{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Request Body"}),e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`{
  "robots": [
    {
      "position": [1.0, 0.5, 1.0],
      "velocity": [0.2, 0, 0.1],
      "goal": [8.0, 0.5, 8.0],
      "radius": 0.5,
      "priority": 0
    }
  ]
}`})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Response"}),e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`{
  "predictions": [
    {
      "robot_index": 0,
      "collision_risk": 0.23,
      "velocity_adjustment": [0.05, 0, -0.02],
      "confidence": 0.91
    }
  ],
  "max_collision_risk": 0.23,
  "inference_time_ms": 4.2
}`})})]})]})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"POST /plan-trajectory"}),e.jsx(t,{children:"Plan collision-free trajectories for all robots"})]}),e.jsxs(o,{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Request Body"}),e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`{
  "robots": [...],  // Same format as /predict
  "num_steps": 50,
  "dt": 0.1
}`})})]}),e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold mb-2",children:"Response"}),e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`{
  "trajectories": [
    {
      "robot_index": 0,
      "positions": [[1.0, 0.5, 1.0], ...],
      "collision_free": true,
      "total_distance": 12.4
    }
  ],
  "planning_time_ms": 145.6
}`})})]})]})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"GET /model-info"}),e.jsx(t,{children:"Get information about the loaded model"})]}),e.jsx(o,{children:e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`{
  "model_loaded": true,
  "model_name": "collision_gnn_v2",
  "parameters": 1247893,
  "version": "2.1.0"
}`})})})]})]}),l==="examples"&&e.jsxs("section",{className:"space-y-8 animate-slide-in",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"text-4xl font-bold mb-4",children:"Examples"}),e.jsx("p",{className:"text-lg text-muted-foreground",children:"Common use cases and integration examples."})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"Warehouse Robot Coordination"}),e.jsx(t,{children:"Multiple AMRs navigating a warehouse floor"})]}),e.jsx(o,{children:e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`import numpy as np
from choreograph_forge import ChoreographForge

planner = ChoreographForge()

# 10 robots in a 20x20m warehouse
num_robots = 10
robots = []
for i in range(num_robots):
    robots.append({
        'position': np.random.uniform([0, 0.5, 0], [20, 0.5, 20]),
        'velocity': [0, 0, 0],
        'goal': np.random.uniform([0, 0.5, 0], [20, 0.5, 20]),
        'radius': 0.4,
        'priority': i
    })

# Control loop
while not all_reached_goals(robots):
    # Predict collisions
    preds = planner.predict(robots)

    # Apply velocity adjustments
    for i, pred in enumerate(preds['predictions']):
        if pred['collision_risk'] > 0.3:
            robots[i]['velocity'] += pred['velocity_adjustment']

    # Update positions
    for robot in robots:
        robot['position'] += robot['velocity'] * dt`})})})]}),e.jsxs(s,{children:[e.jsxs(r,{children:[e.jsx(i,{children:"ROS Integration"}),e.jsx(t,{children:"Using ChoreographForge with ROS2"})]}),e.jsx(o,{children:e.jsx("pre",{className:"bg-secondary p-4 rounded-lg overflow-x-auto text-sm",children:e.jsx("code",{children:`import rclpy
from rclpy.node import Node
from nav_msgs.msg import Odometry
from geometry_msgs.msg import Twist
import requests

class CollisionAvoider(Node):
    def __init__(self):
        super().__init__('collision_avoider')
        self.api_url = 'http://localhost:8000'

        # Subscribe to all robot odometry
        self.odom_subs = []
        for i in range(5):
            sub = self.create_subscription(
                Odometry,
                f'/robot_{i}/odom',
                lambda msg, idx=i: self.odom_callback(msg, idx),
                10
            )
            self.odom_subs.append(sub)

        # Publishers for velocity commands
        self.cmd_pubs = [
            self.create_publisher(Twist, f'/robot_{i}/cmd_vel', 10)
            for i in range(5)
        ]

        self.robot_states = [None] * 5
        self.create_timer(0.1, self.control_loop)

    def control_loop(self):
        if any(s is None for s in self.robot_states):
            return

        # Call collision prediction API
        response = requests.post(
            f'{self.api_url}/predict',
            json={'robots': self.robot_states}
        )
        preds = response.json()['predictions']

        # Publish adjusted velocities
        for i, pred in enumerate(preds):
            twist = Twist()
            twist.linear.x = self.robot_states[i]['velocity'][0]
            twist.linear.y = self.robot_states[i]['velocity'][1]

            if pred['collision_risk'] > 0.3:
                adj = pred['velocity_adjustment']
                twist.linear.x += adj[0]
                twist.linear.y += adj[1]

            self.cmd_pubs[i].publish(twist)`})})})]})]})]})})]})})}export{T as default};
