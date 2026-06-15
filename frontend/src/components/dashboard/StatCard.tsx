import { Card } from "react-bootstrap";
import { motion } from "framer-motion";

interface Props {
  title: string;
  value: number;
  icon: React.ReactNode;
}

function StatCard({
  title,
  value,
  icon
}: Props) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="stat-card">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6>{title}</h6>
              <h2>{value}</h2>
            </div>

            <div
              style={{
                fontSize: "2rem"
              }}
            >
              {icon}
            </div>
          </div>
        </Card.Body>
      </Card>
    </motion.div>
  );
}

export default StatCard;