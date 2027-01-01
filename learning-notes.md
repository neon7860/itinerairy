# Learning Notes for this repo

## Customising Markdown links

```tsx
<Markdown
  remarkPlugins={[remarkGfm]}
  components={{
    a: ({ node: _node, ...props }) => (
      <a {...props} className="" target="_blank" rel="noopener noreferrer" />
    ),
  }}
>
  {plan}
</Markdown>
```

Render the below in markdown but display URL's in a different way. The 'components' bit is to tell react-markdown to use my custom a tag rather than its default. The ...props represents the info the react-markdown provides for this a html tag. target="\_blank" rel="noopener noreferrer" opens the URL in a new tab rather than the same.

## Docker

The dockerfile is the recipe docker follows to build an image. docker build reads the recipe from top to bottom. 

### Stage 1
Copy the package.json and install any dependencies from the frontend. Copies the react code too. It then runs npm build which nbuilds the frontend. 

### Stage 2
It installs the python packages in requirements.txt and then copies the fastapi code. It also copies the built website (from stage 1) into /app/static. Lastly it sets the start command. This is the image we actually keep and use. 

### Image vs container
Images are the finished package. It has the built website, the python api, all the libraries they need. It is just sitting there. Its a built app we have not used or started. 
A container is a running copy of that image. Starting it is what serves the website. 