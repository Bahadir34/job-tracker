import { Link } from "react-router-dom";
import styles from "./card.module.scss";
import { Calendar, Edit, MapPin, Trash } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/en";
import api from "../../utils/service";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import {
  deleteJob,
  setError,
  setJobs,
  setLoading,
} from "../../redux/slices/jobSlice";

dayjs.extend(relativeTime);

const Card = ({ job }) => {
  const dispatch = useDispatch();

  let date;

  if (job.status === "Pending") {
    date = "applied " + dayjs(job.date).fromNow();
  } else if (job.status === "Rejected") {
    date = "rejected on " + dayjs(job.rejection_date).format("DD-MMM");
  } else if (job.status === "Interview") {
    date = "interview on " + dayjs(job.interview_date).format("DD-MMM");
  } else if (job.status === "Accepted") {
    date = "accepted " + dayjs(job.accept_date).format("DD-MMM");
  }

  const handleDelete = () => {
    if (!confirm("Silmek istediginizden emin misiniz?")) return;
    dispatch(setLoading());
    api
      .delete(`/jobs/${job.id}`)
      .then(() => {
        toast.success("Silme islemibasarili");
        dispatch(deleteJob(job.id));
      })
      .catch((err) => {
        dispatch(setError(err.message));
        toast.error("Silme islemi basarisiz");
      });
  };

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <div>
          <h1>{job.company[0]}</h1>

          <div className={styles.info}>
            <h2>{job.position}</h2>
            <h4>{job.company}</h4>
          </div>
        </div>
        <div className={styles.buttons}>
          <Link to={`/edit/${job.id}`}>
            <button>
              <Edit />
            </button>
          </Link>

          <button onClick={handleDelete}>
            <Trash />
          </button>
        </div>
      </div>
      <div className={styles.line} />
      <div className={styles.body}>
        <p>
          <MapPin />
          {job.location}
        </p>
      </div>
      <div className={styles.bottom}>
        <span>
          <Calendar />
          {date ? date : ""}
        </span>

        <StatusBadge status={job.status} />
      </div>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "255, 193, 7";
      case "Interview":
        return "13, 110, 253";
      case "Rejected":
        return "220, 53, 69";
      case "Accepted":
        return "25, 135, 84";
      default:
        return "108, 117, 125";
    }
  };

  return (
    <span
      className={styles.statusBadge}
      style={{
        "--status-color": getStatusColor(status),
        "--status-bg": `rgba(${getStatusColor(status)} , .5)`,
        margin: 0,
      }}
    >
      {status}
    </span>
  );
};

export default Card;
