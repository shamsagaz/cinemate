import Card from "../components/Card";
import { useFetch } from "../hooks/useFetch";
import { useTitle } from "../hooks/useTitle";

export const MovieList = ({apiPath, title}:{apiPath: string, title: string}) => {
  const { data: movies } = useFetch({ apiPath });
  useTitle({ title });

  return (
    <main>
      <section className="mx-auto py-7">
        <div className="flex justify-center flex-wrap other:justify-evenly">       
          { movies.map((movie) => (
            <Card movie={movie} />
          )) }          
        </div>
      </section>
    </main>
  )
}