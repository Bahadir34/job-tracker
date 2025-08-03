import React from "react";
import styles from "./home.module.scss";
import { useSelector } from "react-redux";
import Loader from "../../components/loader";
import Error from "../../components/error";
import Card from "../../components/card";

const Home = () => {
  const { jobs, isLoading, error } = useSelector((store) => store.jobReducer);

  /* 
  
  * Jobs verisini status degerine gore gruplandirma yapicaz.
  
  reduce() kullanicaz, status degerlerine gore gruplicaz
  */

  const groupedJobs = jobs.reduce((grouped, job) => {
    if (!grouped[job.status]) {
      grouped[job.status] = [];
    }

    grouped[job.status].push(job);

    return grouped;
  }, {});

  if (isLoading) return <Loader />;
  if (error) return <Error info={error} />;
  if (jobs.length === 0) return <Empty />;
  return (
    <div className={styles.layout}>
      <div className={styles.stack}>
        {Object.entries(groupedJobs).map(([category, array], key) => (
          <div
            key={key}
            className={`${styles.group} fade-in-up`}
            style={{ animationDelay: `${key * 0.1}s` }}
          >
            <h1>{category}</h1>

            <div className={styles.list}>
              {array.map((job, key) => (
                <div key={key} className="stagger-item">
                  <Card job={job} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
