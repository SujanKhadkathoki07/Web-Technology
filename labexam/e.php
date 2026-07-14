<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>qstn b</title>
</head>
<body>
    <h2 style="text-align: left;">Registration from</h2>
    <form method="post" action="">
        Username:<input type="text" id="" name="name" placeholder="Enter username">
        <br>
        <br>
        Password:<input type="password" id="" name="password" placeholder="Enter password">
        <br>
        <br>
        <input type="submit" value="submit">
    </form>

    <?php
    $name=$_POST['name'];
    $password=$_POST['password'];
      echo"  <table border='1'
      <tr>
      <th> Name</th>
      <th>Password</th>
      </tr>

      <tr>
      <td>$name</td>
      <td>$password</td>
      </tr>";


    ?>

</body>
</html>