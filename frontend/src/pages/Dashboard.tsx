import { useEffect, useState } from "react";

import {
 Row,
 Col
} from "react-bootstrap";

import {
 FaUsers,
 FaPhone,
 FaCheckCircle,
 FaTrophy,
 FaTimesCircle,
 FaUserPlus
} from "react-icons/fa";

import api from "../api/axios";

import PageWrapper from "../components/layout/PageWrapper";

import StatCard from "../components/dashboard/StatCard";

import StatusChart from "../components/dashboard/StatusChart";

function Dashboard() {

 const [stats,setStats] =
 useState<any>({});

 const loadDashboard =
 async () => {

  try {

   const response =
   await api.get(
    "/dashboard"
   );

   setStats(
    response.data
   );

  } catch(err){

   console.log(err);

  }

 };

 useEffect(() => {

  loadDashboard();

 },[]);

 return (

  <PageWrapper>

   <h2
    className="mb-4"
   >
    Dashboard
   </h2>

   <Row className="g-4">

    <Col md={4}>
     <StatCard
      title="Total Leads"
      value={
       stats.totalLeads || 0
      }
      icon={<FaUsers />}
     />
    </Col>

    <Col md={4}>
     <StatCard
      title="New"
      value={
       stats.new || 0
      }
      icon={<FaUserPlus />}
     />
    </Col>

    <Col md={4}>
     <StatCard
      title="Contacted"
      value={
       stats.contacted || 0
      }
      icon={<FaPhone />}
     />
    </Col>

    <Col md={4}>
     <StatCard
      title="Qualified"
      value={
       stats.qualified || 0
      }
      icon={<FaCheckCircle />}
     />
    </Col>

    <Col md={4}>
     <StatCard
      title="Won"
      value={
       stats.won || 0
      }
      icon={<FaTrophy />}
     />
    </Col>

    <Col md={4}>
     <StatCard
      title="Lost"
      value={
       stats.lost || 0
      }
      icon={<FaTimesCircle />}
     />
    </Col>

   </Row>

<div
  className="main-card p-4 mt-4"
>
  <h4
    className="mb-4 text-center"
  >
    Lead Status Overview
  </h4>

  <StatusChart
    newCount={stats.new || 0}
    contacted={stats.contacted || 0}
    qualified={stats.qualified || 0}
    won={stats.won || 0}
    lost={stats.lost || 0}
  />
</div>

  </PageWrapper>

 );

}

export default Dashboard;