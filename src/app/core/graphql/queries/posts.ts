import { gql } from 'apollo-angular';

export const GET_POSTS = gql`
// This is a GraphQL query that fetches the first 10 posts with their title, slug, excerpt, date, and featured image URL.
query GetPosts {
  posts(first: 10) {
    nodes {
      title
      slug
      excerpt
      date
      featuredImage {
        node {
          sourceUrl
        }
      }
    }
  }
}

`;