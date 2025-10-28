# Tests


## Run the server with clinic js

```bash
clinic doctor -- node index.js
```

## Download the file wrong way

``` bash
autocannon -c 10 -d 20 http://localhost:3000/download-wrong
```


## Download the file right way

``` bash
autocannon -c 10 -d 20 http://localhost:3000/download-right
```

