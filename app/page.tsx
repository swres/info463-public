import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.description}>
        <div>
          <a
            href="https://vercel.com?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built and maintained by Spencer Williams
          </a>
        </div>
      </div>

      <div className={styles.center}>
        <h1>Welcome to INFO 463</h1>
      </div>

      <div className={styles.description}>
      <p>This is a course website to compile resources and lab assignments for INFO 463 at the University 
          of Washington, as taught by me (Spencer). Here, you will find links to all of the activities you 
          need to complete coursework in my class.
        </p>
      </div>

      <div className={styles.grid}>
      <a
          href="lab1"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Affordances <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab2"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Fitt's Law <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab3"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Pointing Techniques <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab4"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Conjunctive Search <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab5"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Text Entry <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab6"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Working with pens <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab7"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            A Tiny Display <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab8"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Surface Input <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="trail-making"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Trail Making Task <span>-&gt;</span>
          </h2>
        </a>

        <a
          href="lab10"
          className={styles.card}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2>
            Reflection <span>-&gt;</span>
          </h2>
        </a>

      </div>
    </main>
  );
}
