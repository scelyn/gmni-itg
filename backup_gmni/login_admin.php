<!DOCTYPE html>
<html>
<head>
    <title>Login Admin GMNI ITG</title>

    <style>

        body{
            font-family: Arial;
            background:#f4f4f4;

            display:flex;
            justify-content:center;
            align-items:center;

            height:100vh;
        }

        .login-box{
            background:white;
            padding:40px;
            width:350px;

            border-radius:15px;

            box-shadow:0 5px 20px rgba(0,0,0,0.1);
        }

        h2{
            text-align:center;
            color:#b91c1c;
            margin-bottom:25px;
        }

        input{
            width:100%;
            padding:12px;
            margin-bottom:15px;

            border:1px solid #ccc;
            border-radius:8px;
        }

        button{
            width:100%;
            padding:12px;

            border:none;
            border-radius:8px;

            background:#b91c1c;
            color:white;

            cursor:pointer;
        }

        button:hover{
            background:#991b1b;
        }

    </style>

</head>
<body>

<div class="login-box">

    <h2>Login Admin</h2>

    <form action="cek_login.php" method="POST">

        <input type="text" name="username" placeholder="Username" required>

        <input type="password" name="password" placeholder="Password" required>

        <button type="submit">Login</button>

    </form>

</div>

</body>
</html>