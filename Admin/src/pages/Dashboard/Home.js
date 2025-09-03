import React from 'react'
import Cardpatient from '../../components/Patient/CardPatient'
import Allpatient from '../../components/Patient/Allpatient';

const Home = () => {
  return (
    <div>
      {/* <Echart/> */}
      <Cardpatient/>
      <Allpatient/>
    </div>
  );
}

export default Home
