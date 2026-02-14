import axios from "axios";
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  useEffect(() => {
    axios
      .get("https://userregistration-env.eba-jarvpaik.eu-north-1.elasticbeanstalk.com/api/allusers")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  }, []);

  const submitHandler = (e) => {
  e.preventDefault();
  console.log("Submit clicked");

  const payload = {
    firstName: e.target.firstName.value,
    lastName: e.target.lastName.value,
    email: e.target.email.value,
    password: e.target.password.value,
  };
  console.log("Payload:", payload);

    axios
      .post("https://userregistration-env.eba-jarvpaik.eu-north-1.elasticbeanstalk.com/api/register", payload)
      .then(() => {
        alert("User Registered Successfully");
        console.log("Success:")
        e.target.reset();
        return axios.get("https://userregistration-env.eba-jarvpaik.eu-north-1.elasticbeanstalk.com/api/allusers");
      })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center text-primary mb-4">
        User Registration
      </h2>

      <div className="row">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <form onSubmit={submitHandler}>
                <input
                  name="firstName"
                  className="form-control mb-2"
                  placeholder="First Name"
                  required
                  />
                <input
                  name="lastName"
                  className="form-control mb-2"
                  placeholder="Last Name"
                  required
                />
                <input
                  name="email"
                  type="email"
                  className="form-control mb-2"
                  placeholder="Email"
                  required
                />
                <input
                  name="password"
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  required
                />
                <button className="btn btn-success w-100">
                  Submit
                </button>
              </form>
            </div>
          </div>

          <button
            className="btn btn-primary w-100 mt-3"
            onClick={() => setShowUsers(!showUsers)}
          >
            {showUsers ? "Hide Users" : "Registered Users"}
          </button>
        </div>

        {showUsers && (
          <div className="col-md-8">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="mb-3">Registered Users</h5>

                {users.length === 0 ? (
                  <p className="text-muted">No users found</p>
                ) : (
                  users.map((u) => (
                    <div
                      key={u.id}
                      className="border rounded p-2 mb-2"
                    >
                      <strong>{u.firstName} {u.lastName}</strong>
                      <div className="text-muted">
                        {u.email}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
